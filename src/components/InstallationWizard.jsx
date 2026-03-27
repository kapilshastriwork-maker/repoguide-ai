import { useState } from 'react'

const TYPE_BADGES = {
  prerequisite: { icon: '📋', label: 'Prerequisite' },
  clone: { icon: '📥', label: 'Clone' },
  install: { icon: '📦', label: 'Install' },
  configure: { icon: '⚙️', label: 'Configure' },
  run: { icon: '▶️', label: 'Run' },
  verify: { icon: '✅', label: 'Verify' },
}

export default function InstallationWizard({ wizard }) {
  const [completedSteps, setCompletedSteps] = useState({})

  if (!wizard?.steps?.length) return null

  const { steps, prerequisites, estimatedTime } = wizard
  const completedCount = Object.values(completedSteps).filter(Boolean).length
  const allDone = completedCount === steps.length

  const toggleStep = (stepNumber) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }))
  }

  const copyCommand = (cmd) => {
    navigator.clipboard.writeText(cmd)
  }

  const getStepBorder = (isCompleted, idx) => {
    if (isCompleted) return 'border-l-4 border-l-green-500'
    if (completedCount === idx) return 'border-l-4 border-l-indigo-500'
    return 'border-l-4 border-l-gray-600'
  }

  return (
    <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {prerequisites?.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-500">Requires:</span>
            {prerequisites.map((p, i) => (
              <span
                key={i}
                className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-gray-300"
              >
                {p}
              </span>
            ))}
          </div>
        )}
        {estimatedTime && (
          <span className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-gray-400">
            ⏱ {estimatedTime}
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm text-gray-400">
            {completedCount} / {steps.length} steps completed
          </span>
          <span className="text-sm text-gray-500">
            {Math.round((completedCount / steps.length) * 100)}%
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-green-500 transition-all duration-500 ease-out"
            style={{
              width: `${(completedCount / steps.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-0">
        {steps.map((step, idx) => {
          const isCompleted = completedSteps[step.stepNumber]
          const isLast = idx === steps.length - 1
          const badge = TYPE_BADGES[step.type] || { icon: '📄', label: step.type }

          return (
            <div key={step.stepNumber} className="flex gap-4">
              {/* Left column: circle + line */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all ${
                    isCompleted
                      ? 'bg-green-500 text-white'
                      : completedCount === idx
                        ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]'
                        : 'bg-white/10 text-gray-500'
                  }`}
                >
                  {isCompleted ? '✓' : step.stepNumber}
                </div>
                {!isLast && (
                  <div
                    className={`w-[2px] flex-1 min-h-[24px] ${
                      isCompleted
                        ? 'bg-gradient-to-b from-green-500 to-green-500/30'
                        : 'bg-white/10'
                    }`}
                  />
                )}
              </div>

              {/* Right column: step card */}
              <div
                className={`flex-1 mb-4 rounded-lg border p-4 transition-all ${getStepBorder(
                  isCompleted,
                  idx
                )} ${
                  isCompleted
                    ? 'bg-green-500/5 border-green-500/20'
                    : 'bg-white/[0.02] border-white/10'
                }`}
              >
                {/* Type badge */}
                <span className="inline-flex items-center gap-1 text-xs text-gray-500 mb-1">
                  {badge.icon} {badge.label}
                </span>

                {/* Title */}
                <h4
                  className={`font-bold mb-1 ${
                    isCompleted ? 'text-green-400' : 'text-white'
                  }`}
                >
                  {step.title}
                </h4>

                {/* Description */}
                <p className="text-sm text-gray-400 mb-3">
                  {step.description}
                </p>

                {/* Command block with terminal header */}
                {step.command && (
                  <div className="rounded-lg overflow-hidden mb-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                      <span className="text-xs text-gray-500 ml-2">$ bash</span>
                    </div>
                    <div className="bg-black/30 px-3 py-2 font-mono text-sm text-gray-200 flex items-center gap-2">
                      <span className="text-green-400">$</span>
                      <span className="flex-1 break-all">{step.command}</span>
                      <button
                        onClick={() => copyCommand(step.command)}
                        className="shrink-0 text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white transition-colors"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                )}

                {/* Mark Complete button */}
                {!isCompleted && (
                  <button
                    onClick={() => toggleStep(step.stepNumber)}
                    className="text-xs px-3 py-1.5 rounded-md bg-green-600/20 hover:bg-green-600/30 text-green-400 border border-green-500/20 transition-colors"
                  >
                    Mark Complete
                  </button>
                )}
                {isCompleted && (
                  <button
                    onClick={() => toggleStep(step.stepNumber)}
                    className="text-xs px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 text-gray-500 transition-colors"
                  >
                    Undo
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Celebration */}
      {allDone && (
        <div className="mt-4 text-center py-4 rounded-lg bg-green-500/10 border border-green-500/30">
          <p className="text-lg font-bold text-green-400">
            🎉 Setup Complete! You&apos;re ready to go!
          </p>
        </div>
      )}
    </div>
  )
}
