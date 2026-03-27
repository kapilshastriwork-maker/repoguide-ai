import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import ChartDataLabels from 'chartjs-plugin-datalabels'

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels)

const COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#06b6d4',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#ec4899',
  '#14b8a6',
]

function formatBytes(bytes) {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`
  if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(1)} KB`
  return `${bytes} B`
}

export default function LanguageChart({ languages }) {
  const entries = Object.entries(languages)
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0)

  const sorted = entries
    .map(([name, bytes]) => ({
      name,
      bytes,
      pct: total > 0 ? parseFloat(((bytes / total) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.bytes - a.bytes)

  const labels = sorted.map((l) => l.name)
  const data = sorted.map((l) => l.pct)
  const colors = sorted.map((_, i) => COLORS[i % COLORS.length])

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors,
        borderColor: '#0f172a',
        borderWidth: 2,
        hoverOffset: 6,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: '65%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%`,
        },
      },
      datalabels: {
        color: '#ffffff',
        font: { weight: 'bold', size: 11 },
        formatter: (value) => `${value}%`,
        display: (ctx) => ctx.dataset.data[ctx.dataIndex] >= 5,
      },
    },
  }

  const centerTextPlugin = {
    id: 'centerText',
    afterDraw(chart) {
      const { ctx, width, height } = chart
      const count = sorted.length
      ctx.save()
      ctx.font = 'bold 22px sans-serif'
      ctx.fillStyle = '#e2e8f0'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(String(count), width / 2, height / 2 - 8)
      ctx.font = '12px sans-serif'
      ctx.fillStyle = '#94a3b8'
      ctx.fillText('languages', width / 2, height / 2 + 12)
      ctx.restore()
    },
  }

  return (
    <div>
      <div className="w-56 mx-auto mb-5">
        <Doughnut
          data={chartData}
          options={options}
          plugins={[centerTextPlugin]}
        />
      </div>
      <div className="space-y-2">
        {sorted.map((lang, i) => (
          <div
            key={lang.name}
            className="flex items-center gap-2 text-sm"
          >
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: colors[i] }}
            />
            <span className="text-gray-200 flex-1">{lang.name}</span>
            <span className="text-gray-400">{lang.pct}%</span>
            <span className="text-gray-500 text-xs w-16 text-right">
              {formatBytes(lang.bytes)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
