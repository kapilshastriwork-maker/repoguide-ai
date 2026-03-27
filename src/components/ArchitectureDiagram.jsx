const NODE_COLORS = {
  frontend: '#6366f1',
  backend: '#8b5cf6',
  database: '#06b6d4',
  api: '#10b981',
  service: '#f59e0b',
  external: '#6b7280',
}

const NODE_LABELS = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
  api: 'API',
  service: 'Service',
  external: 'External',
}

const LAYER_X = {
  frontend: 100,
  backend: 350,
  api: 350,
  database: 600,
  service: 600,
  external: 850,
}

const NODE_W = 160
const NODE_H = 70
const SVG_W = 1000
const SVG_H = 500

function computePositions(nodes) {
  const layerGroups = {}
  nodes.forEach((node) => {
    const x = LAYER_X[node.type] || 350
    if (!layerGroups[x]) layerGroups[x] = []
    layerGroups[x].push(node)
  })

  const positions = {}
  Object.entries(layerGroups).forEach(([xStr, group]) => {
    const x = Number(xStr)
    const spacing = (SVG_H - 80) / (group.length + 1)
    group.forEach((node, i) => {
      positions[node.id] = {
        x,
        y: spacing * (i + 1),
      }
    })
  })

  return positions
}

function getEdgePath(fromPos, toPos) {
  const x1 = fromPos.x + NODE_W / 2
  const y1 = fromPos.y + NODE_H / 2
  const x2 = toPos.x - NODE_W / 2
  const y2 = toPos.y + NODE_H / 2

  const midX = (x1 + x2) / 2
  const cpx1 = midX
  const cpy1 = y1
  const cpx2 = midX
  const cpy2 = y2

  return {
    path: `M ${x1} ${y1} C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${x2} ${y2}`,
    labelX: midX,
    labelY: (y1 + y2) / 2 - 6,
  }
}

export default function ArchitectureDiagram({ architecture }) {
  if (!architecture?.nodes?.length) return null

  const { nodes, edges = [] } = architecture
  const positions = computePositions(nodes)
  const activeTypes = [...new Set(nodes.map((n) => n.type))]

  return (
    <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-6">
      <div className="flex justify-center overflow-x-auto">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          width="100%"
          style={{ maxWidth: '900px', minWidth: '600px' }}
        >
          <defs>
            <filter
              id="shadow"
              x="-10%"
              y="-10%"
              width="130%"
              height="130%"
            >
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="4"
                floodOpacity="0.3"
                floodColor="#000000"
              />
            </filter>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="8"
              markerHeight="8"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
            </marker>
          </defs>

          {/* Edges */}
          {edges.map((edge, idx) => {
            const fromPos = positions[edge.from]
            const toPos = positions[edge.to]
            if (!fromPos || !toPos) return null

            const fromNode = nodes.find((n) => n.id === edge.from)
            const edgeColor = fromNode
              ? NODE_COLORS[fromNode.type] || '#6b7280'
              : '#6b7280'

            const { path, labelX, labelY } = getEdgePath(fromPos, toPos)

            return (
              <g key={`edge-${idx}`}>
                <path
                  d={path}
                  stroke={edgeColor}
                  strokeOpacity={0.8}
                  strokeWidth={2}
                  fill="none"
                  markerEnd="url(#arrow)"
                />
                {edge.label && (
                  <>
                    <rect
                      x={labelX - edge.label.length * 3.5 - 4}
                      y={labelY - 8}
                      width={edge.label.length * 7 + 8}
                      height={16}
                      rx={4}
                      fill="#1e293b"
                      stroke="#334155"
                      strokeWidth={1}
                    />
                    <text
                      x={labelX}
                      y={labelY + 4}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize={10}
                      fontFamily="sans-serif"
                    >
                      {edge.label}
                    </text>
                  </>
                )}
              </g>
            )
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const pos = positions[node.id]
            if (!pos) return null
            const color = NODE_COLORS[node.type] || '#6b7280'

            return (
              <g key={node.id}>
                <rect
                  x={pos.x}
                  y={pos.y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={12}
                  fill={color}
                  filter="url(#shadow)"
                />
                <text
                  x={pos.x + NODE_W / 2}
                  y={pos.y + NODE_H / 2 - 6}
                  textAnchor="middle"
                  fill="white"
                  fontSize={14}
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  {node.label}
                </text>
                {node.description && (
                  <text
                    x={pos.x + NODE_W / 2}
                    y={pos.y + NODE_H / 2 + 14}
                    textAnchor="middle"
                    fill="white"
                    fillOpacity={0.6}
                    fontSize={10}
                    fontFamily="sans-serif"
                  >
                    {node.description.length > 24
                      ? node.description.slice(0, 22) + '...'
                      : node.description}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="bg-white/[0.02] border border-white/10 rounded-lg p-3 mt-4">
        <div className="flex flex-wrap gap-4 justify-center">
          {activeTypes.map((type) => (
            <div key={type} className="flex items-center gap-1.5 text-sm text-gray-400">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: NODE_COLORS[type] || '#6b7280' }}
              />
              <span>{NODE_LABELS[type] || type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
