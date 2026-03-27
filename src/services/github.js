const GITHUB_API = 'https://api.github.com'

function parseRepoUrl(url) {
  const match = url.match(
    /github\.com\/([^/\s]+)\/([^/\s#?]+?)(?:\.git|\/)?(?:[#?].*)?$/
  )
  if (!match) return null
  return { owner: match[1], repo: match[2] }
}

async function safeFetch(url, headers) {
  try {
    const res = await fetch(url, { headers })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

export async function fetchRepoData(repoUrl) {
  const parsed = parseRepoUrl(repoUrl)
  if (!parsed) throw new Error('Invalid GitHub URL')

  const { owner, repo } = parsed
  const headers = {
    Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
    Accept: 'application/vnd.github.v3+json',
  }

  const [repoInfo, readmeRes, contents, languages, contributors] =
    await Promise.all([
      safeFetch(`${GITHUB_API}/repos/${owner}/${repo}`, headers),
      safeFetch(`${GITHUB_API}/repos/${owner}/${repo}/readme`, headers),
      safeFetch(`${GITHUB_API}/repos/${owner}/${repo}/contents`, headers),
      safeFetch(`${GITHUB_API}/repos/${owner}/${repo}/languages`, headers),
      safeFetch(`${GITHUB_API}/repos/${owner}/${repo}/contributors`, headers),
    ])

  let readme = null
  if (readmeRes?.content) {
    try {
      readme = atob(readmeRes.content)
    } catch {
      readme = null
    }
  }

  return { repoInfo, readme, contents, languages, contributors }
}
