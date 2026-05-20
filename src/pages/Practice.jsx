import { useState, useEffect } from 'react'
import { scenarios } from '../data/phrases'
import { scoreReadback } from '../utils/scorer'
import { getNextScenario } from '../utils/adaptive'

const STATUS = {
  IDLE: 'idle',
  LISTENING: 'listening',
  PROCESSING: 'processing',
  RESULT: 'result'
}

function Practice({ sessionHistory, setSessionHistory }) {
  const [currentScenario, setCurrentScenario] = useState(() =>
    getNextScenario(scenarios, [])
  )
  const [status, setStatus] = useState(STATUS.IDLE)
  const [transcript, setTranscript] = useState('')
  const [result, setResult] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const next = getNextScenario(scenarios, sessionHistory)
    setCurrentScenario(next)
  }, [])

  const speakATC = (text) => {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.rate = 0.85
    utter.pitch = 0.9
    utter.volume = 1
    utter.onstart = () => setIsPlaying(true)
    utter.onend = () => setIsPlaying(false)
    window.speechSynthesis.speak(utter)
  }

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert('Speech recognition not supported. Please use Google Chrome.')
      return
    }

    const rec = new SpeechRecognition()
    rec.continuous = false
    rec.interimResults = false
    rec.lang = 'en-US'

    rec.onstart = () => setStatus(STATUS.LISTENING)

    rec.onresult = (e) => {
      const text = e.results[0][0].transcript
      setTranscript(text)
      setStatus(STATUS.PROCESSING)
      setTimeout(() => processResult(text), 600)
    }

    rec.onerror = () => {
      setStatus(STATUS.IDLE)
      alert('Microphone error. Please allow microphone access and try again.')
    }

    rec.start()
  }

  const processResult = (text) => {
    const scored = scoreReadback(text, currentScenario)
    setResult(scored)

    const historyEntry = {
      scenarioId: currentScenario.id,
      category: currentScenario.category,
      score: scored.score,
      passed: scored.passed,
      errors: scored.errors,
      transcript: text,
      timestamp: new Date().toISOString()
    }
    setSessionHistory(prev => [...prev, historyEntry])
    setStatus(STATUS.RESULT)
  }

  const nextScenario = () => {
    const updatedHistory = [...sessionHistory, {
      scenarioId: currentScenario.id,
      score: result?.score || 0,
      passed: result?.passed || false,
      errors: result?.errors || []
    }]
    const next = getNextScenario(scenarios, updatedHistory)
    setCurrentScenario(next)
    setStatus(STATUS.IDLE)
    setTranscript('')
    setResult(null)
  }

  const retryScenario = () => {
    setStatus(STATUS.IDLE)
    setTranscript('')
    setResult(null)
  }

  if (!currentScenario) return (
    <div className="flex items-center justify-center h-64">
      <p className="text-atc-muted">Loading scenario...</p>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full ${
            currentScenario.difficulty === 'beginner'
              ? 'bg-green-500/20 text-green-400'
              : currentScenario.difficulty === 'intermediate'
              ? 'bg-amber-500/20 text-amber-400'
              : 'bg-red-500/20 text-red-400'
          }`}>
            {currentScenario.difficulty}
          </span>
          <span className="ml-3 text-atc-muted text-sm capitalize">
            {currentScenario.category}
          </span>
        </div>
        <span className="text-atc-muted text-sm">
          Scenario #{currentScenario.id} of {scenarios.length}
        </span>
      </div>

      {/* ATC Message Card */}
      <div className="bg-atc-navy border border-atc-blue rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-atc-accent animate-pulse"></div>
          <span className="text-atc-accent text-xs font-semibold uppercase tracking-widest">
            ATC Transmission
          </span>
        </div>
        <p className="text-white text-xl font-medium leading-relaxed mb-6">
          "{currentScenario.atc_message}"
        </p>
        <button
          onClick={() => speakATC(currentScenario.atc_message)}
          disabled={isPlaying}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            isPlaying
              ? 'bg-atc-blue text-atc-muted cursor-not-allowed'
              : 'bg-atc-accent hover:bg-blue-600 text-white'
          }`}
        >
          {isPlaying ? (
            <>
              <span className="w-3 h-3 rounded-full bg-atc-muted animate-pulse"></span>
              Playing...
            </>
          ) : (
            <> &#9654; Play transmission </>
          )}
        </button>
      </div>

      {/* Hint */}
      <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl px-5 py-3 mb-6 flex gap-3 items-start">
        <span className="text-amber-400 mt-0.5">&#9888;</span>
        <p className="text-amber-300 text-sm">{currentScenario.hint}</p>
      </div>

      {/* IDLE */}
      {status === STATUS.IDLE && (
        <div className="text-center py-8">
          <p className="text-atc-muted text-sm mb-6">
            Listen to the transmission, then press to speak your readback
          </p>
          <button
            onClick={startListening}
            className="w-24 h-24 rounded-full bg-atc-accent hover:bg-blue-600 text-white text-4xl flex items-center justify-center mx-auto transition-all hover:scale-110 shadow-lg shadow-blue-500/30"
          >
            &#127908;
          </button>
          <p className="text-atc-muted text-xs mt-4">Press to speak</p>
        </div>
      )}

      {/* LISTENING */}
      {status === STATUS.LISTENING && (
        <div className="text-center py-8">
          <div className="w-24 h-24 rounded-full bg-red-500 flex items-center justify-center mx-auto mb-4 animate-pulse shadow-lg shadow-red-500/40">
            <span className="text-white text-4xl">&#127908;</span>
          </div>
          <p className="text-red-400 font-semibold">Listening...</p>
          <p className="text-atc-muted text-xs mt-2">Speak your readback clearly</p>
        </div>
      )}

      {/* PROCESSING */}
      {status === STATUS.PROCESSING && (
        <div className="text-center py-8">
          <div className="w-24 h-24 rounded-full bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-amber-400 text-2xl font-bold">...</span>
          </div>
          <p className="text-amber-400 font-semibold">Analysing readback...</p>
          {transcript && (
            <p className="text-atc-muted text-sm mt-2 italic">"{transcript}"</p>
          )}
        </div>
      )}

      {/* RESULT */}
      {status === STATUS.RESULT && result && (
        <div className="mt-2">

          {/* Score banner */}
          <div className={`rounded-2xl p-6 mb-6 border ${
            result.passed
              ? 'bg-green-500/10 border-green-500/30'
              : 'bg-red-500/10 border-red-500/30'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-2xl font-bold text-white">
                  {result.score}
                  <span className="text-atc-muted text-lg">/100</span>
                </p>
                <p className={`text-sm font-semibold mt-1 ${
                  result.passed ? 'text-green-400' : 'text-red-400'
                }`}>
                  {result.passed
                    ? 'Passed — good readback!'
                    : 'Not passed — review the errors below'}
                </p>
              </div>
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                result.passed ? 'bg-green-500/20' : 'bg-red-500/20'
              }`}>
                {result.passed ? '✓' : '✗'}
              </div>
            </div>

            {/* Normalized text shown to user for transparency */}
            <div className="bg-black/20 rounded-xl px-4 py-3 mb-2">
              <p className="text-atc-muted text-xs uppercase tracking-wide mb-1">You said</p>
              <p className="text-white text-sm italic">"{transcript}"</p>
            </div>
          </div>

          {/* Element breakdown */}
          <div className="bg-atc-navy border border-atc-blue rounded-2xl p-6 mb-6">
            <h3 className="text-white font-semibold mb-4">Element breakdown</h3>
            <div className="space-y-3">
              {result.feedback.map((item) => (
                <div
                  key={item.element}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl border ${
                    item.status === 'correct'
                      ? 'bg-green-500/10 border-green-500/20'
                      : item.status === 'partial'
                      ? 'bg-amber-500/10 border-amber-500/20'
                      : 'bg-red-500/10 border-red-500/20'
                  }`}
                >
                  <div>
                    <p className="text-xs text-atc-muted uppercase tracking-wide capitalize mb-0.5">
                      {item.element.replace('_', ' ')}
                    </p>
                    <p className="text-white text-sm font-medium">"{item.text}"</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    item.status === 'correct'
                      ? 'bg-green-500/20 text-green-400'
                      : item.status === 'partial'
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {item.status === 'correct'
                      ? 'Correct'
                      : item.status === 'partial'
                      ? 'Partial'
                      : 'Missing'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Correct answer */}
          <div className="bg-atc-navy border border-atc-blue rounded-2xl p-6 mb-6">
            <p className="text-atc-muted text-xs uppercase tracking-wide mb-2">
              Correct readback
            </p>
            <p className="text-atc-accent text-lg font-medium">
              "{currentScenario.expected_readback}"
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={retryScenario}
              className="flex-1 border border-atc-blue hover:border-atc-accent text-atc-muted hover:text-white py-3 rounded-xl font-medium transition-all"
            >
              Try again
            </button>
            <button
              onClick={nextScenario}
              className="flex-1 bg-atc-accent hover:bg-blue-600 text-white py-3 rounded-xl font-medium transition-all"
            >
              Next scenario
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Practice