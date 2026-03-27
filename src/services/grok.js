const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

export async function generateOnboardingGuide(repoData) {
  const { repoInfo, readme, contents, languages, contributors } = repoData

  const fileNames = (contents || []).map((f) => f.name)
  const contributorLogins = (contributors || []).slice(0, 5).map((c) => c.login)
  const readmeSnippet = (readme || '').slice(0, 3000)

  const systemPrompt = `You are an expert developer onboarding assistant. 
Always respond in raw JSON format only. No markdown, no backticks, no explanation.`

  const userPrompt = `Analyze this GitHub repository and generate a detailed 
onboarding guide in this EXACT JSON format:
{
  "projectOverview": "2-3 paragraphs about what the project does",
  "setupInstructions": "step by step setup guide based on the readme",
  "codebaseStructure": "explain the folder structure and key files",
  "howToContribute": "how to contribute, coding standards, PR process",
  "faq": "5 common questions a new developer would ask with answers"
}

NAME: ${repoInfo?.name || 'N/A'}
DESCRIPTION: ${repoInfo?.description || 'N/A'}
LANGUAGE: ${repoInfo?.language || 'N/A'}
STARS: ${repoInfo?.stargazers_count ?? 'N/A'}
README: ${readmeSnippet || 'N/A'}
FILES: ${JSON.stringify(fileNames)}
LANGUAGES USED: ${JSON.stringify(languages || {})}
TOP CONTRIBUTORS: ${JSON.stringify(contributorLogins)}`

  const res = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 2000,
      temperature: 0.7,
    })
  })

  if (!res.ok) {
    const errorBody = await res.json()
    console.error("Groq full error:", JSON.stringify(errorBody))
    throw new Error(`Groq API error: ${res.status}`)
  }

  const data = await res.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) throw new Error('No content in Groq response')

  const jsonMatch = content.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('No JSON found in Groq response')

  return JSON.parse(jsonMatch[0])
}

export async function detectTechStack(repoData) {
  const { readme, contents, languages } = repoData

  const fileNames = (contents || []).map((f) => f.name)
  const readmeSnippet = (readme || '').slice(0, 3000)

  const systemPrompt = `You are an expert software engineer. 
Always respond in raw JSON format only. No markdown, no backticks, no explanation.`

  const userPrompt = `Analyze this GitHub repository and return ONLY a JSON array of tech stack items. Each item should have:
{ name: string, category: string, icon: string (emoji) }
Categories can be: 'Frontend', 'Backend', 'Database', 'DevOps', 'Testing', 'AI/ML', 'Language', 'Other'

Repository data:
FILES: ${JSON.stringify(fileNames)}
LANGUAGES: ${JSON.stringify(languages || {})}
README snippet: ${readmeSnippet || 'N/A'}

Return ONLY the JSON array, no explanation, no backticks.`

  const res = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 2000,
      temperature: 0.3,
    })
  })

  if (!res.ok) {
    const errorBody = await res.json()
    console.error("Groq full error (tech stack):", JSON.stringify(errorBody))
    return []
  }

  const data = await res.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) return []

  const jsonMatch = content.match(/\[[\s\S]*\]/)
  if (!jsonMatch) return []

  try {
    return JSON.parse(jsonMatch[0])
  } catch {
    return []
  }
}

export async function analyzeComplexity(repoData) {
  const { repoInfo, readme, contents } = repoData

  const fileNames = (contents || []).map((f) => f.name)
  const readmeSnippet = (readme || '').slice(0, 3000)

  const systemPrompt = `You are an expert software engineer. 
Always respond in raw JSON format only. No markdown, no backticks, no explanation.`

  const userPrompt = `Analyze this GitHub repository and return ONLY this JSON:
{
  "overallScore": number (1-100),
  "level": "Beginner" | "Intermediate" | "Advanced" | "Expert",
  "categories": [
    { "name": "Code Structure", "score": number (1-100), "comment": string },
    { "name": "Documentation", "score": number (1-100), "comment": string },
    { "name": "Dependencies", "score": number (1-100), "comment": string },
    { "name": "Setup Complexity", "score": number (1-100), "comment": string },
    { "name": "Contributor Friendliness", "score": number (1-100), "comment": string }
  ],
  "summary": string (2 sentences explaining the score),
  "bestFor": string (who should work on this repo)
}

Repository data:
NAME: ${repoInfo?.name || 'N/A'}
LANGUAGE: ${repoInfo?.language || 'N/A'}
STARS: ${repoInfo?.stargazers_count ?? 'N/A'}
FILES: ${JSON.stringify(fileNames)}
README: ${readmeSnippet || 'N/A'}

Return ONLY JSON, no backticks, no explanation.`

  const res = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 2000,
      temperature: 0.4,
    })
  })

  if (!res.ok) {
    const errorBody = await res.json()
    console.error("Groq full error (complexity):", JSON.stringify(errorBody))
    return null
  }

  const data = await res.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) return null

  const jsonMatch = content.match(/\{[\s\S]*\}/)
  if (!jsonMatch) return null

  try {
    return JSON.parse(jsonMatch[0])
  } catch {
    return null
  }
}

export async function generateArchitecture(repoData) {
  const { repoInfo, readme, contents } = repoData

  const fileNames = (contents || []).map((f) => f.name)
  const readmeSnippet = (readme || '').slice(0, 3000)

  const systemPrompt = `You are an expert software architect. 
Always respond in raw JSON format only. No markdown, no backticks, no explanation.`

  const userPrompt = `Analyze this GitHub repository and return ONLY this JSON
describing its software architecture:
{
  "nodes": [
    { "id": string, "label": string, "type": "frontend" | "backend" | "database" | "api" | "service" | "external", "description": string }
  ],
  "edges": [
    { "from": string (node id), "to": string (node id), "label": string (e.g. HTTP, SQL, calls) }
  ]
}
Keep it simple: 4-8 nodes maximum.

Repository data:
NAME: ${repoInfo?.name || 'N/A'}
DESCRIPTION: ${repoInfo?.description || 'N/A'}
LANGUAGE: ${repoInfo?.language || 'N/A'}
FILES: ${JSON.stringify(fileNames)}
README: ${readmeSnippet || 'N/A'}

Return ONLY JSON, no backticks, no explanation.`

  const res = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 2000,
      temperature: 0.4,
    })
  })

  if (!res.ok) {
    const errorBody = await res.json()
    console.error("Groq full error (architecture):", JSON.stringify(errorBody))
    return null
  }

  const data = await res.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) return null

  const jsonMatch = content.match(/\{[\s\S]*\}/)
  if (!jsonMatch) return null

  try {
    return JSON.parse(jsonMatch[0])
  } catch {
    return null
  }
}

export async function generateInstallationWizard(repoData) {
  const { repoInfo, readme, contents } = repoData

  const fileNames = (contents || []).map((f) => f.name)
  const readmeSnippet = (readme || '').slice(0, 3000)

  const systemPrompt = `You are an expert DevOps engineer. 
Always respond in raw JSON format only. No markdown, no backticks, no explanation.`

  const userPrompt = `Analyze this GitHub repository and return ONLY this JSON:
{
  "steps": [
    {
      "stepNumber": number,
      "title": string (short step title),
      "command": string (exact terminal command or null),
      "description": string (what this step does),
      "type": "prerequisite" | "clone" | "install" | "configure" | "run" | "verify"
    }
  ],
  "prerequisites": [string] (e.g. "Node.js 18+", "Python 3.8+"),
  "estimatedTime": string (e.g. "5 minutes")
}

Repository data:
NAME: ${repoInfo?.name || 'N/A'}
LANGUAGE: ${repoInfo?.language || 'N/A'}
FILES: ${JSON.stringify(fileNames)}
README: ${readmeSnippet || 'N/A'}

Return ONLY JSON, no backticks, no explanation.`

  const res = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 2000,
      temperature: 0.4,
    })
  })

  if (!res.ok) {
    const errorBody = await res.json()
    console.error("Groq full error (wizard):", JSON.stringify(errorBody))
    return null
  }

  const data = await res.json()
  const content = data.choices?.[0]?.message?.content

  if (!content) return null

  const jsonMatch = content.match(/\{[\s\S]*\}/)
  if (!jsonMatch) return null

  try {
    return JSON.parse(jsonMatch[0])
  } catch {
    return null
  }
}
