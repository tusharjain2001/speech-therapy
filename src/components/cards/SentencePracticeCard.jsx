import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRecorder } from '../../hooks/useRecorder'
import RecordSection from '../RecordSection'

const SENTENCE_WORDS = ['Ravi', 'rode', 'a', 'red', 'rocket.']
const R_WORDS = new Set(['Ravi', 'rode', 'red', 'rocket.'])
const MAX_DURATION_MS = 12000

export default function SentencePracticeCard({ onComplete }) {
  const { recState, audioUrl, toggle, stopRecording } = useRecorder()
  const autoStopRef = useRef(null)

  useEffect(() => {
    if (recState === 'recording') {
      autoStopRef.current = setTimeout(stopRecording, MAX_DURATION_MS)
    }
    return () => clearTimeout(autoStopRef.current)
  }, [recState, stopRecording])

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-7 flex flex-col gap-7">
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-sky-600 bg-sky-50 px-3 py-1 rounded-full mb-4">
          Exercise 5 — Sentence Practice
        </span>
        <h2 className="text-xl font-bold text-slate-800 leading-snug">
          Read this sentence slowly.
        </h2>
        <p className="text-sm text-slate-400 mt-1">Pause before each R word — that brief moment helps.</p>
      </div>

      <div className="bg-linear-to-br from-sky-50 to-indigo-50 rounded-2xl p-6 border border-sky-100">
        <p className="text-sm text-sky-600 font-semibold mb-3 uppercase tracking-wider">Read aloud:</p>
        <p className="text-2xl font-bold text-slate-800 leading-relaxed">
          {SENTENCE_WORDS.map((word, i) => (
            <span key={i}>
              {R_WORDS.has(word) ? (
                <span className="text-indigo-600">{word}</span>
              ) : (
                word
              )}
              {i < SENTENCE_WORDS.length - 1 && ' '}
            </span>
          ))}
        </p>
        <p className="text-xs text-slate-400 mt-3">
          R words are highlighted — give each one a little extra care.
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
