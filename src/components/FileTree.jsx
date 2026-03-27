import { useState } from 'react'

function getFileIcon(name) {
  const ext = name.split('.').pop()?.toLowerCase()
  switch (ext) {
    case 'js':
    case 'jsx':
    case 'ts':
    case 'tsx':
      return '🟨'
    case 'py':
      return '🐍'
    case 'md':
      return '📝'
    case 'json':
      return '📋'
    case 'css':
    case 'scss':
      return '🎨'
    case 'html':
      return '🌐'
    case 'yml':
    case 'yaml':
      return '⚙️'
    case 'sh':
      return '💻'
    default:
      break
  }
  if (name.startsWith('.env') || name.endsWith('.example')) return '🔐'
  return '📄'
}

function formatSize(bytes) {
  if (!bytes) return ''
  const kb = bytes / 1024
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`
  return `${kb.toFixed(1)} KB`
}

export default function FileTree({ contents, owner, repo }) {
  const [expanded, setExpanded] = useState({})
  const [expandAll, setExpandAll] = useState(null)

  const sorted = [...(contents || [])].sort((a, b) => {
    if (a.type === 'dir' && b.type !== 'dir') return -1
    if (a.type !== 'dir' && b.type === 'dir') return 1
    return a.name.localeCompare(b.name)
  })

  const totalFiles = sorted.filter((i) => i.type === 'file').length
  const totalFolders = sorted.filter((i) => i.type === 'dir').length

  const isOpen = (path) => {
    if (expandAll === true) return true
    if (expandAll === false) return false
    return !!expanded[path]
  }

  const toggleFolder = (path) => {
    setExpandAll(null)
    setExpanded((prev) => ({ ...prev, [path]: !prev[path] }))
  }

  const handleExpandAll = () => {
    const newState = expandAll !== true
    setExpandAll(newState)
    setExpanded({})
  }

  const openFile = (path) => {
    if (owner && repo) {
      window.open(
        `https://github.com/${owner}/${repo}/blob/main/${path}`,
        '_blank'
      )
    }
  }

  return (
    <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.02] border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-white">📁 File Tree</span>
          <span className="text-xs bg-indigo-500/20 text-indigo-400 rounded-full px-2 py-0.5">
            {totalFolders} folders
          </span>
          <span className="text-xs bg-cyan-500/20 text-cyan-400 rounded-full px-2 py-0.5">
            {totalFiles} files
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExpandAll}
            className="text-xs px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            {expandAll === true ? '▼ Collapse All' : '▶ Expand All'}
          </button>
        </div>
      </div>

      {/* Tree */}
      <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
        {sorted.map((item, idx) => (
          <div key={item.path}>
            <div
              className={`flex items-center gap-2 py-2 px-4 cursor-pointer hover:bg-white/5 transition-colors ${
                idx % 2 === 0 ? 'bg-white/[0.015]' : ''
              }`}
              style={{ paddingLeft: `${16}px` }}
              onClick={() =>
                item.type === 'dir' ? toggleFolder(item.path) : openFile(item.path)
              }
            >
              {item.type === 'dir' ? (
                <>
                  <span
                    className="text-gray-400 text-xs transition-transform duration-200 inline-block"
                    style={{
                      transform: isOpen(item.path)
                        ? 'rotate(90deg)'
                        : 'rotate(0deg)',
                    }}
                  >
                    ▶
                  </span>
                  <span>📁</span>
                  <span className="text-sm text-gray-200 font-medium">{item.name}</span>
                </>
              ) : (
                <>
                  <span className="text-xs text-transparent">▶</span>
                  <span>{getFileIcon(item.name)}</span>
                  <span className="text-sm text-gray-300 flex-1">
                    {item.name}
                  </span>
                  {item.size > 0 && (
                    <span className="text-xs text-gray-500 shrink-0">
                      {formatSize(item.size)}
                    </span>
                  )}
                </>
              )}
            </div>

            {item.type === 'dir' && isOpen(item.path) && (
              <div className="pl-8 text-xs text-gray-500 py-1.5 px-4 italic bg-white/[0.01]">
                (contents loaded from root level only)
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
