function Navbar({ currentPage, setCurrentPage, stats }) {
  return (
    <nav className="bg-atc-navy border-b border-atc-blue px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-atc-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
          ATC
        </div>
        <span className="text-white font-semibold text-lg">Voice Practice</span>
      </div>

      <div className="flex items-center gap-2">
        {['home', 'practice', 'progress'].map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              currentPage === page
                ? 'bg-atc-accent text-white'
                : 'text-atc-muted hover:text-white hover:bg-atc-blue'
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {stats && (
        <div className="flex items-center gap-4 text-sm">
          <span className="text-atc-muted">Avg Score: <span className="text-atc-green font-bold">{stats.averageScore}%</span></span>
          <span className="text-atc-muted">Passed: <span className="text-white font-bold">{stats.passed}/{stats.totalAttempts}</span></span>
        </div>
      )}
    </nav>
  )
}

export default Navbar