import { useState } from 'react'
import { fetchRepoData } from './services/github'
import { generateOnboardingGuide, detectTechStack, analyzeComplexity, generateArchitecture, generateInstallationWizard } from './services/grok'
import LanguageChart from './components/LanguageChart'
import ComplexityScore from './components/ComplexityScore'
import FileTree from './components/FileTree'
import ArchitectureDiagram from './components/ArchitectureDiagram'
import InstallationWizard from './components/InstallationWizard'

const cards = [
  {
    icon: '📖',
    title: 'Project Overview',
    field: 'projectOverview',
    color: '#6366f1',
  },
  {
    icon: '⚙️',
    title: 'Setup & Installation',
    field: 'setupInstructions',
    color: '#10b981',
  },
  {
    icon: '🗂️',
    title: 'Codebase Structure',
    field: 'codebaseStructure',
    color: '#f59e0b',
  },
  {
    icon: '🚀',
    title: 'How to Contribute',
    field: 'howToContribute',
    color: '#8b5cf6',
  },
  {
    icon: '❓',
    title: 'FAQ',
    field: 'faq',
    color: '#06b6d4',
  },
]

function SectionHeader({ icon, title, description }) {
  return (
    <div className="mb-5 border-l-4 border-indigo-500 pl-4">
      <h3 className="text-xl font-bold">
        {icon} {title}
      </h3>
      {description && (
        <p className="text-sm text-gray-400 mt-1">{description}</p>
      )}
    </div>
  )
}

function App() {
  const [inputUrl, setInputUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [repoData, setRepoData] = useState(null)
  const [guide, setGuide] = useState(null)
  const [error, setError] = useState('')
  const [copiedField, setCopiedField] = useState(null)
  const [techStack, setTechStack] = useState(null)
  const [complexity, setComplexity] = useState(null)
  const [architecture, setArchitecture] = useState(null)
  const [wizard, setWizard] = useState(null)

  const handleGenerate = async () => {
    if (!inputUrl.trim()) {
      setError('Please enter a GitHub repo URL')
      return
    }

    setError('')
    setIsLoading(true)
    setShowResults(false)
    setRepoData(null)
    setGuide(null)
    setTechStack(null)
    setComplexity(null)
    setArchitecture(null)
    setWizard(null)

    try {
      const data = await fetchRepoData(inputUrl)
      console.log('repoData:', data)
      setRepoData(data)

      const [guideData, stackData, complexityData, archData, wizardData] = await Promise.all([
        generateOnboardingGuide(data),
        detectTechStack(data),
        analyzeComplexity(data),
        generateArchitecture(data),
        generateInstallationWizard(data),
      ])
      console.log('guide:', guideData)
      console.log('techStack:', stackData)
      console.log('complexity:', complexityData)
      console.log('architecture:', archData)
      console.log('wizard:', wizardData)
      setGuide(guideData)
      setTechStack(stackData)
      setComplexity(complexityData)
      setArchitecture(archData)
      setWizard(wizardData)

      setShowResults(true)
    } catch {
      setError('Invalid GitHub URL or repo not found')
    } finally {
      setIsLoading(false)
    }
  }

  const formatField = (field, value) => {
    if (!value) return ''
    if (field === 'faq') {
      if (typeof value === 'string') return value
      return Object.entries(value).reduce((acc, [key, val]) => {
        if (key.startsWith('q')) return acc + `Q${key.replace('q', '')}: ${val}\n`
        if (key.startsWith('a')) return acc + `A${key.replace('a', '')}: ${val}\n\n`
        return acc
      }, '')
    }
    return typeof value === 'string' ? value : JSON.stringify(value)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-white">
      {/* Navbar */}
      <nav className="w-full border-b border-white/10 bg-[#0f172a]/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <svg
              className="w-8 h-8 text-indigo-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xl font-bold tracking-tight">
              RepoGuide AI
            </span>
          </div>
          <p className="text-sm text-gray-400">
            Instant AI-powered onboarding for any GitHub repo
          </p>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-start pt-12 sm:pt-16 px-4">
        <div
          className="max-w-2xl w-full text-center rounded-2xl py-8 px-6"
          style={{
            background:
              'linear-gradient(-45deg, #1e1b4b, #312e81, #4c1d95, #0f172a)',
            backgroundSize: '400% 400%',
            animation: 'gradient-shift 15s ease infinite',
          }}
        >
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
            Understand any GitHub repo{' '}
            <span className="text-indigo-400">in seconds</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-400 max-w-xl mx-auto">
            Paste a GitHub repo URL and get a complete onboarding guide instantly
          </p>

          {/* Input + Button in pill container */}
          <div className="mt-8 flex items-center gap-2 max-w-xl mx-auto rounded-full bg-white/5 border border-white/10 p-1.5 focus-within:shadow-[0_0_20px_rgba(99,102,241,0.3)] focus-within:border-indigo-500/40 transition-all">
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://github.com/username/repository"
              className="flex-1 px-4 py-2.5 rounded-full bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading || !inputUrl.trim()}
              className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-white text-sm transition-colors shadow-lg shadow-indigo-600/25 whitespace-nowrap"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Generating...
                </span>
              ) : (
                'Generate Guide'
              )}
            </button>
          </div>

          {/* Stat Badges */}
          <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
            <span className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-gray-400">
              ⚡ Powered by Groq AI
            </span>
            <span className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-gray-400">
              🔗 GitHub API
            </span>
            <span className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-gray-400">
              🆓 100% Free
            </span>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-6 flex items-center gap-3 border border-red-500/30 bg-red-500/10 rounded-lg px-4 py-3 text-left">
              <span className="text-xl shrink-0">⚠️</span>
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}
        </div>

        {/* Loading Screen */}
        {isLoading && (
          <div className="mt-16 flex flex-col items-center gap-6" style={{ animation: 'section-fade-in 0.5s ease forwards' }}>
            <span className="text-6xl animate-pulse">🤖</span>
            <p className="text-lg text-gray-300 animate-pulse font-medium">
              Analyzing repository with AI...
            </p>
            <div className="w-64 h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500"
                style={{
                  backgroundSize: '200% 100%',
                  animation: 'progress-bar 2s linear infinite',
                }}
              />
            </div>
          </div>
        )}

        {/* Results Section */}
        {showResults && !isLoading && (
          <div className="mt-12 w-full max-w-[1100px] pb-20" style={{ animation: 'section-fade-in 0.6s ease forwards' }}>
            <h2 className="text-2xl font-extrabold text-center mb-8">
              Your Onboarding Guide
            </h2>

            {/* Repo Info Banner */}
            {repoData?.repoInfo && (
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-5 mb-8 border-l-4 border-l-indigo-500 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ animation: 'section-fade-in 0.4s ease forwards' }}>
                <img
                  src={`https://github.com/${repoData.repoInfo.owner?.login || 'ghost'}.png?size=40`}
                  alt="owner avatar"
                  className="w-10 h-10 rounded-full border border-white/10"
                />
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-lg">{repoData.repoInfo.name}</span>
                  {repoData.repoInfo.description && (
                    <span className="text-gray-400 text-sm hidden sm:inline">&mdash; {repoData.repoInfo.description}</span>
                  )}
                </div>
                <div className="flex items-center gap-6 flex-wrap">
                  <div className="flex items-center gap-1.5 text-sm text-gray-300 border-r border-white/10 pr-6">
                    <span>⭐</span>
                    <span>{repoData.repoInfo.stargazers_count?.toLocaleString()} stars</span>
                  </div>
                  {repoData.repoInfo.language && (
                    <div className="flex items-center gap-1.5 text-sm text-gray-300 border-r border-white/10 pr-6">
                      <span>💻</span>
                      <span>{repoData.repoInfo.language}</span>
                    </div>
                  )}
                  {repoData.contributors?.[0]?.login && (
                    <div className="flex items-center gap-1.5 text-sm text-gray-300">
                      <span>👤</span>
                      <span>{repoData.contributors[0].login}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tech Stack + Language Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
              {/* Tech Stack */}
              {techStack && techStack.length > 0 && (
                <div className="bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.08] rounded-xl p-6" style={{ animation: 'section-fade-in 0.5s ease forwards' }}>
                  <SectionHeader
                    icon="🔧"
                    title="Tech Stack"
                    description="Technologies detected in this repository"
                  />
                  {Object.entries(
                    techStack.reduce((groups, item) => {
                      const cat = item.category || 'Other'
                      if (!groups[cat]) groups[cat] = []
                      groups[cat].push(item)
                      return groups
                    }, {})
                  ).map(([category, items]) => (
                    <div key={category} className="mb-4 last:mb-0">
                      <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">
                        {category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {items.map((item, idx) => (
                          <span
                            key={`${item.name}-${idx}`}
                            className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3.5 py-1.5 text-sm"
                            style={{
                              opacity: 0,
                              animation: 'fade-in 0.4s ease forwards',
                              animationDelay: `${idx * 80}ms`,
                            }}
                          >
                            <span>{item.icon}</span>
                            <span className="text-gray-200 font-medium">{item.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {/* Language Breakdown */}
              {repoData?.languages && Object.keys(repoData.languages).length > 0 && (
                <div className="bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.08] rounded-xl p-6" style={{ animation: 'section-fade-in 0.5s ease forwards' }}>
                  <SectionHeader
                    icon="📊"
                    title="Language Breakdown"
                    description="Distribution of programming languages used"
                  />
                  <LanguageChart languages={repoData.languages} />
                </div>
              )}
            </div>

            <div className="border-t border-white/5 pt-8" />

            {/* Code Complexity Score */}
            {complexity && (
              <div className="mb-8" style={{ animation: 'section-fade-in 0.5s ease forwards' }}>
                <SectionHeader
                  icon="📈"
                  title="Code Complexity Score"
                  description="AI analysis of repository complexity and contributor friendliness"
                />
                <ComplexityScore complexity={complexity} />
              </div>
            )}

            <div className="border-t border-white/5 pt-8" />

            {/* File Tree Explorer */}
            {repoData?.contents && (
              <div className="mb-8" style={{ animation: 'section-fade-in 0.5s ease forwards' }}>
                <SectionHeader
                  icon="📁"
                  title="File Tree Explorer"
                  description="Browse the repository file structure"
                />
                <FileTree
                  contents={repoData.contents}
                  owner={repoData.repoInfo?.owner?.login}
                  repo={repoData.repoInfo?.name}
                />
              </div>
            )}

            <div className="border-t border-white/5 pt-8" />

            {/* Architecture Diagram */}
            {architecture && (
              <div className="mb-8" style={{ animation: 'section-fade-in 0.5s ease forwards' }}>
                <SectionHeader
                  icon="🏗️"
                  title="Architecture Diagram"
                  description="Visual representation of the software architecture"
                />
                <ArchitectureDiagram architecture={architecture} />
              </div>
            )}

            <div className="border-t border-white/5 pt-8" />

            {/* Installation Wizard */}
            {wizard && (
              <div className="mb-8" style={{ animation: 'section-fade-in 0.5s ease forwards' }}>
                <SectionHeader
                  icon="🧙"
                  title="Installation Wizard"
                  description="Step-by-step setup guide for this repository"
                />
                <InstallationWizard wizard={wizard} />
              </div>
            )}

            <div className="border-t border-white/5 pt-8" />

            {/* Guide Cards - 2 column grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {cards.map((card) => (
                <div
                  key={card.title}
                  className="relative bg-white/[0.03] border border-white/[0.08] rounded-xl p-8 transition-all hover:bg-white/[0.05] group"
                  style={{ borderTopColor: card.color, borderTopWidth: '3px' }}
                >
                  {/* Copy Button */}
                  {guide?.[card.field] && (
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(
                          formatField(card.field, guide[card.field])
                        )
                        setCopiedField(card.field)
                        setTimeout(() => setCopiedField(null), 2000)
                      }}
                      className="absolute top-4 right-4 text-xs px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 transition-colors text-gray-400 hover:text-white"
                    >
                      {copiedField === card.field ? '✅ Copied!' : '📋 Copy'}
                    </button>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{card.icon}</span>
                    <h3 className="text-lg font-bold">{card.title}</h3>
                  </div>
                  {guide?.[card.field] ? (
                    <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                      {formatField(card.field, guide[card.field])}
                    </p>
                  ) : (
                    <div className="flex items-center gap-2 text-gray-400">
                      <svg
                        className="animate-spin h-4 w-4 text-indigo-400"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      <span className="text-sm italic">Generating...</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center">
        <p className="text-sm text-gray-500">
          RepoGuide AI &mdash; Open source onboarding assistant
        </p>
        <div className="mt-2 inline-flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
          <span>⚡</span>
          <span>Powered by Groq AI + GitHub API</span>
        </div>
      </footer>
    </div>
  )
}

export default App
