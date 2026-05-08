import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Lightbulb, AlertTriangle } from 'lucide-react'
import { mockInsight } from '../data/mockData'
import AppAvatar from '../components/AppAvatar'

export default function ProfileInsightPage() {
  const navigate = useNavigate()
  const { weaknessItems, metrics, aiHabits, recommendations } = mockInsight

  return (
    <div className="min-h-screen bg-surface">
      {/* Top bar */}
      <div className="h-14 bg-white border-b border-border flex items-center px-4 gap-3 flex-shrink-0">
        <button className="btn-ghost !p-2" onClick={() => navigate('/profile-card')}>
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-lg font-semibold text-heading">我的画像</h1>
      </div>

      {/* Scrollable content */}
      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* ── Header Card ── */}
        <div className="bg-white rounded-2xl border border-border p-6 flex items-center gap-4">
          <AppAvatar size={56} frame="soft-square" />
          <div>
            <h2 className="text-base font-semibold text-heading">我的学习画像</h2>
            <p className="text-xs text-text-secondary mt-0.5">
              基于你的笔记、做题和标签使用情况综合分析
            </p>
          </div>
        </div>

        {/* ── Metrics Grid ── */}
        <div>
          <SectionTitle title="学习指标" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {metrics.map((m) => {
              const barColor = {
                mint: 'bg-mint-500',
                blue: 'bg-accent-blue',
                coral: 'bg-accent-coral',
                yellow: 'bg-accent-yellow',
                pink: 'bg-accent-pink',
              }[m.color] || 'bg-mint-500'

              return (
                <div
                  key={m.id}
                  className="bg-white rounded-xl border border-border p-4 transition-shadow hover:shadow-sm"
                >
                  <p className="text-xs text-text-secondary mb-2">{m.name}</p>
                  <p className="text-2xl font-semibold text-heading mb-2">{m.value}</p>
                  <div className="h-1.5 bg-mint-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barColor}`}
                      style={{ width: `${(m.value / m.maxValue) * 100}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Weakness Items ── */}
        <div>
          <SectionTitle title="学习弱点" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {weaknessItems.map((w) => (
              <div
                key={w.id}
                className="bg-white rounded-xl border border-border p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-heading">{w.name}</p>
                    <span className="text-[10px] text-text-secondary/60 bg-mint-50 px-2 py-0.5 rounded-full mt-1 inline-block">
                      {w.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-analysis">
                    <AlertTriangle size={12} />
                    <span>{w.level}%</span>
                  </div>
                </div>
                <p className="text-xs text-text-secondary mb-2.5">{w.description}</p>
                <div className="h-1.5 bg-mint-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-analysis"
                    style={{ width: `${w.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── AI Habits ── */}
        <div>
          <SectionTitle title="AI 使用习惯" />
          <div className="bg-white rounded-xl border border-border divide-y divide-border">
            {aiHabits.map((h) => (
              <div key={h.id} className="px-4 py-3.5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-text-primary">{h.name}</span>
                  <span className="text-xs font-medium text-mint-600">{h.usage}%</span>
                </div>
                <p className="text-xs text-text-secondary mb-2">{h.description}</p>
                <div className="h-1.5 bg-mint-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-mint-400"
                    style={{ width: `${h.usage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Recommendations ── */}
        <div>
          <SectionTitle title="个性化建议" />
          <div className="space-y-2">
            {recommendations.map((rec, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-border p-4 flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-mint-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Lightbulb size={16} className="text-mint-600" />
                </div>
                <p className="text-sm text-text-primary leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom spacer */}
        <div className="h-4" />
      </div>
    </div>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <h3 className="text-sm font-semibold text-heading mb-3 flex items-center gap-2">
      <span className="w-1 h-4 bg-mint-500 rounded-full" />
      {title}
    </h3>
  )
}
