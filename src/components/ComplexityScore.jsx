import { useState, useEffect } from 'react'

function getScoreColor(score) {
  if (score <= 30) return '#10b981'
  if (score <= 60) return '#f59e0b'
  if (score <= 80) return '#f97316'
  return '#ef4444'
}

function getScoreTailwind(score) {
  if (score <= 30) return { bg: 'bg-green-500/20', text: 'text-green-400', bar: 'bg-green-500' }
  if (score <= 60) return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', bar: 'bg-yellow-500' }
  if (score <= 80) return { bg: 'bg-orange-500/20', text: 'text-orange-400', bar: 'bg-orange-500' }
  return { bg: 'bg-red-500/20', text: 'text-red-400', bar: 'bg-red-500' }
}

function getLevelEmoji(level) {
  switch (level) {
    case 'Beginner': return '🟢'
    case 'Intermediate': return '⚡'
    case 'Advanced': return '🟠'
    case 'Expert': return '🔴'
    default: return '📊'
  }
}

function CategoryBar({ name, score, comment, delay }) {
  const [animate, setAnimate] = useState(false)
  const colors = getScoreTailwind(score)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div className="border-b border-white/5 pb-4 mb-4 last:border-0 last:pb-0 last:mb-0">
      <div className="flex items-center gap-3 mb-1">
        <span className="text-sm text-gray-300 w-44 shrink-0">{name}</span>
        <div className="flex-1 h-3 rounded-full bg-white/10 overflow-hidden">
          <div
            className={`h-full rounded-full ${colors.bar} transition-all duration-1000 ease-out`}
            style={{ width: animate ? `${score}%` : '0%' }}
          />
        </div>
        <span className={`text-sm font-bold w-10 text-right ${colors.text}`}>{score}</span>
      </div>
      {comment && (
        <p className="text-xs text-gray-500 ml-44 pl-3 mt-1">{comment}</p>
      )}
    </div>
  )
}

export default function ComplexityScore({ complexity }) {
  const { overallScore, level, categories, summary, bestFor } = complexity
  const color = getScoreColor(overallScore)
  const tw = getScoreTailwind(overallScore)

  return (
    <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-6">
      <div className="flex flex-col items-center mb-6">
        {/* Circular Gauge */}
        <div
          className="relative w-36 h-36 rounded-full flex items-center justify-center mb-4"
          style={{
            background: `conic-gradient(${color} ${overallScore}%, rgba(255,255,255,0.08) ${overallScore}%)`,
          }}
        >
          <div className="absolute inset-3 rounded-full bg-[#0f172a] flex items-center justify-center">
            <span className="text-4xl font-extrabold" style={{ color }}>
              {overallScore}
            </span>
          </div>
        </div>

        {/* Level Badge */}
        <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold ${tw.bg} ${tw.text}`}>
          {getLevelEmoji(level)} {level}
        </span>
      </div>

      {/* Summary */}
      {summary && (
        <p className="text-sm text-gray-300 text-center mb-2 leading-relaxed max-w-lg mx-auto">{summary}</p>
      )}

      {/* Best For */}
      {bestFor && (
        <p className="text-sm text-gray-500 text-center mb-6">
          <span className="text-gray-400 font-medium">Best for:</span> {bestFor}
        </p>
      )}

      {/* Category Bars */}
      <div className="border-t border-white/10 pt-5">
        {categories?.map((cat, idx) => (
          <CategoryBar
            key={cat.name}
            name={cat.name}
            score={cat.score}
            comment={cat.comment}
            delay={idx * 150}
          />
        ))}
      </div>
    </div>
  )
}
