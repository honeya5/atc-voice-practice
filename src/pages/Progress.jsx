import { errorTypes } from '../data/phrases'

function Progress({ sessionHistory, setCurrentPage }) {
  if (sessionHistory.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-atc-navy border border-atc-blue flex items-center justify-center mx-auto mb-6 text-4xl">
          📊
        </div>
        <h2 className="text-white text-2xl font-bold mb-3">No practice sessions yet</h2>
        <p className="text-atc-muted mb-8">Complete at least one scenario to see your progress here.</p>
        <button
          onClick={() => setCurrentPage('practice')}
          className="bg-atc-accent hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-medium transition-all"
        >
          Start your first session
        </button>
      </div>
    )
  }

  const totalAttempts = sessionHistory.length
  const avgScore = Math.round(sessionHistory.reduce((a, b) => a + b.score, 0) / totalAttempts)
  const bestScore = Math.max(...sessionHistory.map(s => s.score))
  const passed = sessionHistory.filter(s => s.passed).length
  const passRate = Math.round((passed / totalAttempts) * 100)

  const errorCounts = {}
  sessionHistory.forEach(s => {
    s.errors.forEach(err => {
      errorCounts[err] = (errorCounts[err] || 0) + 1
    })
  })
  const sortedErrors = Object.entries(errorCounts).sort((a, b) => b[1] - a[1])

  const categoryCounts = {}
  sessionHistory.forEach(s => {
    categoryCounts[s.category] = (categoryCounts[s.category] || 0) + 1
  })

  const recentSessions = [...sessionHistory].reverse().slice(0, 5)

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-amber-400'
    return 'text-red-400'
  }

  const getBarColor = (score) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-amber-500'
    return 'bg-red-500'
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      {/* Page title */}
      <div className="mb-8">
        <h1 className="text-white text-3xl font-bold mb-2">Your Progress</h1>
        <p className="text-atc-muted">Track your improvement across all practice sessions</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total attempts', value: totalAttempts, color: 'text-white' },
          { label: 'Average score', value: `${avgScore}%`, color: getScoreColor(avgScore) },
          { label: 'Best score', value: `${bestScore}%`, color: 'text-atc-accent' },
          { label: 'Pass rate', value: `${passRate}%`, color: getScoreColor(passRate) },
        ].map(s => (
          <div key={s.label} className="bg-atc-navy border border-atc-blue rounded-2xl p-5 text-center">
            <div className={`text-3xl font-bold mb-1 ${s.color}`}>{s.value}</div>
            <div className="text-atc-muted text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* Score history */}
        <div className="bg-atc-navy border border-atc-blue rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-5">Score history</h3>
          <div className="space-y-3">
            {sessionHistory.slice(-8).map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-atc-muted text-xs w-16 shrink-0 capitalize">{s.category}</span>
                <div className="flex-1 bg-atc-dark rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${getBarColor(s.score)}`}
                    style={{ width: `${s.score}%` }}
                  />
                </div>
                <span className={`text-xs font-bold w-10 text-right ${getScoreColor(s.score)}`}>
                  {s.score}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Most common errors */}
        <div className="bg-atc-navy border border-atc-blue rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-5">Most common errors</h3>
          {sortedErrors.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-green-400 font-semibold">No errors recorded!</p>
              <p className="text-atc-muted text-sm mt-1">Perfect readbacks so far</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedErrors.slice(0, 6).map(([errType, count]) => (
                <div key={errType} className="flex items-center justify-between">
                  <span className="text-atc-muted text-sm">
                    {errorTypes[errType] || errType}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-atc-dark rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full bg-red-500"
                        style={{ width: `${Math.min((count / totalAttempts) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="text-red-400 text-xs font-bold w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* Categories practised */}
        <div className="bg-atc-navy border border-atc-blue rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-5">Categories practised</h3>
          <div className="space-y-2">
            {Object.entries(categoryCounts).map(([cat, count]) => (
              <div key={cat} className="flex items-center justify-between px-3 py-2 bg-atc-dark rounded-xl">
                <span className="text-white text-sm capitalize">{cat}</span>
                <span className="text-atc-accent text-sm font-bold">{count}x</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent sessions */}
        <div className="bg-atc-navy border border-atc-blue rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-5">Recent sessions</h3>
          <div className="space-y-3">
            {recentSessions.map((s, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 bg-atc-dark rounded-xl">
                <div>
                  <p className="text-white text-sm capitalize">{s.category}</p>
                  <p className="text-atc-muted text-xs mt-0.5 italic truncate max-w-[180px]">
                    "{s.transcript}"
                  </p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className={`text-sm font-bold ${getScoreColor(s.score)}`}>{s.score}%</p>
                  <p className={`text-xs mt-0.5 ${s.passed ? 'text-green-400' : 'text-red-400'}`}>
                    {s.passed ? 'Passed' : 'Failed'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Improvement tip */}
      {sortedErrors.length > 0 && (
        <div className="bg-atc-navy border border-amber-500/30 rounded-2xl p-6 flex gap-4 items-start">
          <span className="text-amber-400 text-2xl shrink-0">💡</span>
          <div>
            <h3 className="text-white font-semibold mb-1">Focus area</h3>
            <p className="text-atc-muted text-sm">
              Your most frequent error is <span className="text-amber-400 font-semibold">
                {errorTypes[sortedErrors[0][0]] || sortedErrors[0][0]}
              </span>. Practice scenarios that include this element more frequently to improve your accuracy.
            </p>
            <button
              onClick={() => setCurrentPage('practice')}
              className="mt-4 bg-amber-500 hover:bg-amber-600 text-white text-sm px-5 py-2 rounded-xl font-medium transition-all"
            >
              Practice now
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default Progress