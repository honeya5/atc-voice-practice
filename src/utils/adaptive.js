export function getNextScenario(scenarios, sessionHistory) {
  if (sessionHistory.length === 0) {
    return scenarios.filter(s => s.difficulty === "beginner")[0]
  }

  const errorCounts = {}
  sessionHistory.forEach(session => {
    session.errors.forEach(err => {
      errorCounts[err] = (errorCounts[err] || 0) + 1
    })
  })

  const recentScores = sessionHistory.slice(-3).map(s => s.score)
  const avgScore = recentScores.reduce((a, b) => a + b, 0) / recentScores.length

  let targetDifficulty = "beginner"
  if (avgScore >= 80) targetDifficulty = "intermediate"
  if (avgScore >= 90) targetDifficulty = "advanced"

  const attempted = sessionHistory.map(s => s.scenarioId)
  const available = scenarios.filter(
    s => s.difficulty === targetDifficulty && !attempted.includes(s.id)
  )

  if (available.length > 0) return available[0]

  const anyUnattempted = scenarios.filter(s => !attempted.includes(s.id))
  if (anyUnattempted.length > 0) return anyUnattempted[0]

  return scenarios[Math.floor(Math.random() * scenarios.length)]
}

export function getProgressStats(sessionHistory) {
  if (sessionHistory.length === 0) return null
  const scores = sessionHistory.map(s => s.score)
  return {
    totalAttempts: sessionHistory.length,
    averageScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    bestScore: Math.max(...scores),
    passed: sessionHistory.filter(s => s.passed).length
  }
}