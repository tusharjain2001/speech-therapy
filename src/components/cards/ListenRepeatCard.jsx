import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const TTS_TEXT = 'R... Rabbit... Red... Rocket.'

export default function ListenRepeatCard({ onComplete }) {
  const [playing, setPlaying] = useState(false)
  const [hasPlayed, setHasPlayed] = useState(false)
  const [supported] = useState(() => 'speechSynthesis' in window)

  const handlePlay = () => {
    if (!supported) {
      setHasPlayed(true)
      return
    }

    if (playing) {
      window.speechSynthesis.cancel()
      setPlaying(false)
      return
    }

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(TTS_TEXT)
    utterance.rate = 0.65
    utterance.pitch = 1.0
    utterance.lang = 'en-US'

    utterance.onstart = () => setPlaying(true)
    utterance.onend = () => { setPlaying(false); setHasPlayed(true) }
    utterance.onerror = () => { setPlaying(false); setHasPlayed(true) }

    // Kick the speechSynthesis engine (avoids silent-first-play on Chrome/Safari)
    window.speechSynthesis.speak(utterance)
  }

  // Cancel speech when card unmounts
  useEffect(() => () => window.speechSynthesis?.cancel(), [])

  const waveHeights = [10, 18, 14, 22, 12, 20, 16]

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-7 flex flex-col gap-7">
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full mb-4">
          Exercise 1 — Listen &amp; Repeat
        </span>
        <h2 className="text-xl font-bold text-slate-800 leading-snug">
          Listen to the R sound, then repeat slowly.
        </h2>
        <p className="text-sm text-slate-400 mt-1">Focus on the back of your tongue lifting gently.</p>
      </div>

      <div className="flex flex-col items-center gap-5">
        <motion.button
          onClick={handlePlay}
          whileTap={{ scale: 0.95 }}
          className={`w-20 h-20 rounded-full flex items-center justify-center shadow-md transition-colors ${
            playing ? 'bg-indigo-600' : 'bg-indigo-50 hover:bg-indigo-100'
          }`}
          aria-label={playing ? 'Stop audio' : 'Play R sound'}
        >
          {playing ? <StopIcon /> : <PlayIcon />}
        </motion.button>

        {/* Waveform bars */}
        <div className="flex items-end gap-1 h-8">
          {waveHeights.map((h, i) => (
            <motion.div
              key={i}
              className="w-1.5 rounded-full bg-indigo-400"
              animate={playing ? { scaleY: [1, h / 10, 0.5, h / 12, 1] } : { scaleY: 1 }}
              transition={
                playing
                  ? { repeat: Infinity, duration: 0.7, delay: i * 0.08, ease: 'easeInOut' }
                  : { duration: 0.3 }
              }
              style={{ height: `${h}px`, transformOrigin: 'bottom' }}
            />
          ))}
        </div>

        <p className="text-xs text-slate-400 font-medium">
          {!supported && 'Audio not supported in this browser'}
          {supported && playing && 'Playing… "R… Rabbit… Red… Rocket"'}
          {supported && !playing && !hasPlayed && 'Tap to hear the R sound'}
          {supported && !playing && hasPlayed && 'Ready to repeat — say it slowly'}
        </p>
      </div>

      <motion.button
        onClick={() => onComplete('clear')}
        disabled={!hasPlayed}
        whileTap={{ scale: 0.97 }}
        className={`w-full py-4 rounded-2xl font-semibold text-base transition-all ${
          hasPlayed
            ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700'
            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
        }`}
      >
        I said it
      </motion.button>
    </div>
  )
}

function PlayIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#4f46e5" opacity="0.15"/>
      <path d="M10 8l6 4-6 4V8z" fill="#4f46e5"/>
    </svg>
  )
}

function StopIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="3"/>
    </svg>
  )
}
