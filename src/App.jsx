import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Practice from './pages/Practice'
import Progress from './pages/Progress'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [sessionHistory, setSessionHistory] = useState([])

  const stats = sessionHistory.length > 0 ? {
    totalAttempts: sessionHistory.length,
    averageScore: Math.round(
      sessionHistory.reduce((a, b) => a + b.score, 0) / sessionHistory.length
    ),
    bestScore: Math.max(...sessionHistory.map(s => s.score)),
    passed: sessionHistory.filter(s => s.passed).length
  } : null

  return (
    <div className="min-h-screen bg-atc-dark">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        stats={stats}
      />

      {currentPage === 'home' && (
        <Home setCurrentPage={setCurrentPage} stats={stats} />
      )}
      {currentPage === 'practice' && (
        <Practice
          sessionHistory={sessionHistory}
          setSessionHistory={setSessionHistory}
        />
      )}
      {currentPage === 'progress' && (
        <Progress
          sessionHistory={sessionHistory}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  )
}

export default App