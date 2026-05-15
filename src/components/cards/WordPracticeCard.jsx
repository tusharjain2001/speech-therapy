import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRecorder } from '../../hooks/useRecorder'
import RecordSection from '../RecordSection'

const MAX_DURATION_MS = 7000

export default function WordPracticeCard({ onComplete }) {
  const { recState, audioUrl, toggle, stopRecording } = useRecorder()
  const autoStopRef = useRef(null)

  // Auto-stop after max duration so users don't record indefinitely
  useEffect(() => {
    if (recState === 'recording') {
      autoStopRef.current = setTimeout(stopRecording, MAX_DURATION_MS)
    }
    return () => clearTimeout(autoStopRef.current)
  }, [recState, stopRecording])

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-7 flex flex-col gap-7">
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-rose-500 bg-rose-50 px-3 py-1 rounded-full mb-4">
          Exercise 4 — Word Practice
        </span>
        <h2 className="text-xl font-bold text-slate-800 leading-snug">
          Say this word out loud.
        </h2>
        <p className="text-sm text-slate-400 mt-1">Take your time — quality over speed.</p>
      </div>

      <div className="bg-linear-to-br from-slate-50 to-indigo-50 rounded-2xl p-6 text-center border border-slate-100">
        <p className="text-5xl font-extrabold text-slate-800 tracking-tight mb-2">Rabbit</p>
        <p className="text-lg text-indigo-500 font-medium tracking-widest">Raa-bit</p>
        <p className="text-xs text-slate-400 mt-3">
          Notice how your tongue starts at the back of your mouth.
        </p>
      </div>

      <RecordSection recState={recState} audioUrl={audioUrl} onToggle={toggle} />

      <AnimatePresence>
        {recState === 'recorded' && (
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={() => onComplete('success')}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-2xl font-semibold text-base bg-indigo-600 text-white shadow-md hover:bg-indigo-700 transition-colors"
          >
            Submit recording
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
