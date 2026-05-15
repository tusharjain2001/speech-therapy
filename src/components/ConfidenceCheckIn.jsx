import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { lessonData } from '../data/lessonData'

const OPTIONS = [
  {
    key: 'easy',
    label: 'Easy',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3"/>
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3"/>
      </svg>
    ),
    selected: 'bg-emerald-500 text-white border-emerald-500',
    idle: 'bg-white text-emerald-600 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50',
    response: lessonData.confidenceResponses.easy,
    responseBg: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  },
  {
    key: 'okay',
    label: 'Okay',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <line x1="8" y1="15" x2="16" y2="15"/>
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3"/>
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3"/>
      </svg>
    ),
    selected: 'bg-indigo-500 text-white border-indigo-500',
    idle: 'bg-white text-indigo-600 border-indigo-200 hover:border-indigo-400 hover:bg-indigo-50',
    response: lessonData.confidenceResponses.okay,
    responseBg: 'bg-indigo-50 border-indigo-200 text-indigo-700',
  },
  {
    key: 'hard',
    label: 'Hard',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 17s1.5-2 4-2 4 2 4 2"/>
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3"/>
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3"/>
      </svg>
    ),
    selected: 'bg-amber-500 text-white border-amber-500',
    idle: 'bg-white text-amber-600 border-amber-200 hover:border-amber-400 hover:bg-amber-50',
    response: lessonData.confidenceResponses.hard,
    responseBg: 'bg-amber-50 border-amber-200 text-amber-700',
  },
]

export default function ConfidenceCheckIn({ onContinue }) {
  const [choice, setChoice] = useState(null)

  const selected = OPTIONS.find((o) => o.key === choice)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl shadow-sm border border-slate-100 p-7 flex flex-col gap-6"
    >
      <div className="text-center">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-violet-500 bg-violet-50 px-3 py-1 rounded-full mb-4">
          Quick check-in
        </span>
        <h2 className="text-xl font-bold text-slate-800">How did that feel?</h2>
        <p className="text-sm text-slate-400 mt-1">Your honest answer helps us adapt to you.</p>
      </div>

      <div className="flex gap-3">
        {OPTIONS.map((opt) => (
          <motion.button
            key={opt.key}
            onClick={() => setChoice(opt.key)}
            whileTap={{ scale: 0.95 }}
            className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl border-2 text-sm font-semibold transition-all ${
              choice === opt.key ? opt.selected : opt.idle
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {choice && selected && (
          <motion.div
            key={choice}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className={`rounded-2xl border px-4 py-3 text-sm font-medium leading-relaxed ${selected.responseBg}`}
          >
            {selected.response}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={onContinue}
        disabled={!choice}
        whileTap={{ scale: 0.97 }}
        className={`w-full py-4 rounded-2xl font-semibold text-base transition-all ${
          choice
            ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700'
            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
        }`}
      >
        Continue
      </motion.button>
    </motion.div>
  )
}
