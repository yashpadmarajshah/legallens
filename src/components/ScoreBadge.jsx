export default function ScoreBadge({ score, verdict, reasoning }) {
  const getColor = () => {
    if (score <= 3) return {
      bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300',
      bar: 'bg-red-500', label: 'Dangerous', emoji: '🔴'
    }
    if (score <= 6) return {
      bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300',
      bar: 'bg-amber-500', label: 'Mixed concerns', emoji: '🟡'
    }
    return {
      bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300',
      bar: 'bg-green-500', label: 'Mostly fair', emoji: '🟢'
    }
  }

  const c = getColor()
  const pct = Math.round((score / 10) * 100)

  return (
    <div className={`rounded-2xl border p-5 transition-all ${c.bg} ${c.border}`}>
      <div className="flex items-start gap-4 mb-3">
        <div className="flex flex-col items-center min-w-16">
          <span className={`text-4xl font-bold ${c.text}`}>{score}</span>
          <span className={`text-xs font-medium ${c.text}`}>out of 10</span>
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-semibold ${c.text}`}>
              {c.emoji} Trust score — {c.label}
            </span>
          </div>
          <div className="w-full bg-white rounded-full h-2.5 border border-slate-200 mb-2">
            <div
              className={`h-2.5 rounded-full transition-all duration-700 ${c.bar}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-500 font-medium mb-2">
            <span>Dangerous</span>
            <span>Trustworthy</span>
          </div>
          
          {reasoning && (
            <p className={`text-xs leading-relaxed ${c.text}`}>
              {reasoning}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
