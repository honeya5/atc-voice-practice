function Home({ setCurrentPage, stats }) {
  const features = [
    {
      icon: '🎙️',
      title: 'Real voice practice',
      desc: 'Speak your readback into the mic — just like a real radio'
    },
    {
      icon: '🧠',
      title: 'AI error detection',
      desc: 'Finds exactly which element was wrong — callsign, runway, altitude'
    },
    {
      icon: '📈',
      title: 'Adaptive difficulty',
      desc: 'Scenarios get harder as your accuracy improves automatically'
    },
    {
      icon: '✅',
      title: 'ICAO standard phrases',
      desc: '150+ phrases built from official ICAO Doc 4444 standards'
    }
  ]

  const scenarios = [
    { label: 'Takeoff clearance', color: 'bg-blue-500' },
    { label: 'Landing clearance', color: 'bg-green-500' },
    { label: 'Taxi instructions', color: 'bg-amber-500' },
    { label: 'Altitude changes', color: 'bg-purple-500' },
    { label: 'Frequency changes', color: 'bg-pink-500' },
    { label: 'Heading instructions', color: 'bg-cyan-500' },
    { label: 'Squawk codes', color: 'bg-orange-500' },
    { label: 'Holding patterns', color: 'bg-red-500' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">

      {/* Hero */}
      <div className="text-center mb-16">
        <div className="inline-block bg-atc-blue text-atc-accent text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          B.Tech Research Project
        </div>
        <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
          Master ATC<br />
          <span className="text-atc-accent">Radio Communication</span>
        </h1>
        <p className="text-atc-muted text-lg max-w-xl mx-auto mb-10">
          Practice real ICAO phraseology with instant AI feedback.
          Know exactly what you got wrong and why — every time.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage('practice')}
            className="bg-atc-accent hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105"
          >
            Start Practice
          </button>
          <button
            onClick={() => setCurrentPage('progress')}
            className="border border-atc-blue hover:border-atc-accent text-atc-muted hover:text-white px-8 py-4 rounded-xl text-lg transition-all"
          >
            View Progress
          </button>
        </div>
      </div>

      {/* Stats bar — only shown if user has history */}
      {stats && (
        <div className="grid grid-cols-4 gap-4 mb-16">
          {[
            { label: 'Attempts', value: stats.totalAttempts },
            { label: 'Avg score', value: `${stats.averageScore}%` },
            { label: 'Best score', value: `${stats.bestScore}%` },
            { label: 'Passed', value: `${stats.passed}/${stats.totalAttempts}` },
          ].map(s => (
            <div key={s.label} className="bg-atc-navy border border-atc-blue rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-atc-accent">{s.value}</div>
              <div className="text-atc-muted text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Features */}
      <div className="grid grid-cols-2 gap-4 mb-16">
        {features.map(f => (
          <div key={f.title} className="bg-atc-navy border border-atc-blue rounded-xl p-6 flex gap-4 items-start">
            <span className="text-2xl">{f.icon}</span>
            <div>
              <h3 className="text-white font-semibold mb-1">{f.title}</h3>
              <p className="text-atc-muted text-sm">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Scenario types */}
      <div>
        <h2 className="text-white font-semibold text-xl mb-6 text-center">8 scenario types covered</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {scenarios.map(s => (
            <span key={s.label} className={`${s.color} bg-opacity-20 border border-opacity-30 text-white text-sm px-4 py-2 rounded-full`}>
              {s.label}
            </span>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Home