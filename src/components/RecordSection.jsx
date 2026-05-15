import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Shared recording UI for WordPracticeCard and SentencePracticeCard.
 * Receives recState and audioUrl from the parent's useRecorder hook.
 */
export default function RecordSection({ recState, audioUrl, onToggle }) {
  const audioRef = useRef(null)
  const [playingBack, setPlayingBack] = useState(false)

  const handlePlayback = () => {
    const el = audioRef.current
    if (!el) return
    if (playingBack) {
      el.pause()
      el.currentTime = 0
      setPlayingBack(false)
    } else {
      el.play().catch(() => setPlayingBack(false))
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Record button */}
      <div className="relative">
        {recState === 'recording' && (
          <motion.div
            className="absolute inset-0 rounded-full bg-red-400"
            animate={{ scale: [1, 1.55, 1], opacity: [0.35, 0, 0.35] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          />
        )}
        <motion.button
          onClick={onToggle}
          whileTap={{ scale: 0.93 }}
          disabled={recState === 'requesting'}
          className={`relative w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-colors ${
            recState === 'idle' || recState === 'error'
              ? 'bg-slate-100 hover:bg-slate-200'
              : recState === 'requesting'
              ? 'bg-slate-200 cursor-not-allowed'
              : recState === 'recording'
              ? 'bg-red-500'
              : 'bg-emerald-500'
          }`}
          aria-label={recState === 'recording' ? 'Stop recording' : 'Start recording'}
        >
          {recState === 'recorded' ? <CheckIcon /> : <MicIcon active={recState === 'recording'} />}
        </motion.button>
      </div>

      {/* Status label */}
      <p className="text-xs text-slate-400 font-medium text-center">
        {recState === 'idle' && 'Tap to record'}
        {recState === 'requesting' && 'Waiting for microphone…'}
        {recState === 'recording' && 'Recording — tap to stop'}
        {recState === 'recorded' && 'Recording saved'}
        {recState === 'error' && 'Mic access denied — check browser permissions'}
      </p>

      {/* Error hint */}
      {recState === 'error' && (
        <p className="text-xs text-amber-600 bg-amber-50 border border-amber-100 rounded-xl px-4 py-2 text-center">
          Allow microphone access in your browser, then tap the button again.
        </p>
      )}

      {/* Playback bar */}
      <AnimatePresence>
        {audioUrl && recState === 'recorded' && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3"
          >
            <button
              onClick={handlePlayback}
              className="w-9 h-9 rounded-full bg-indigo-100 hover:bg-indigo-200 flex items-center justify-center shrink-0 transition-colors"
              aria-label={playingBack ? 'Stop playback' : 'Play recording'}
            >
              {playingBack ? <StopSmallIcon /> : <PlaySmallIcon />}
            </button>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-700">Your recording</p>
              <p className="text-xs text-slate-400">Tap play to hear yourself</p>
            </div>
            {/* Tap record to re-record hint */}
            <button
              onClick={onToggle}
              className="text-xs text-indigo-400 hover:text-indigo-600 font-medium shrink-0"
              aria-label="Record again"
            >
              Re-record
            </button>

            <audio
              ref={audioRef}
              src={audioUrl}
              onEnded={() => setPlayingBack(false)}
              onPause={() => setPlayingBack(false)}
              onPlay={() => setPlayingBack(true)}
              className="hidden"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MicIcon({ active }) {
  const color = active ? 'white' : '#64748b'
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <rect x="9" y="2" width="6" height="11" rx="3"/>
      <path d="M5 11a7 7 0 0014 0" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="12" y1="18" x2="12" y2="22" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="9" y1="22" x2="15" y2="22" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

function PlaySmallIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#4f46e5" aria-hidden="true">
      <path d="M8 5v14l11-7z"/>
    </svg>
  )
}

function StopSmallIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="#4f46e5" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="2"/>
    </svg>
  )
}
