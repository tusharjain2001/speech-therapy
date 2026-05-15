import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const OPTIONS = ['Rabbit', 'Apple', 'Sun']
const CORRECT_INDEX = 0

export default function WordQuizCard({ onComplete }) {
  const [selected, setSelected] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  const isCorrect = selected === CORRECT_INDEX

  const handleSelect = (i) => {
    if (confirmed) return
    setSelected(i)
  }

  const handleConfirm = () => {
    if (selected === null) return
    setConfirmed(true)
    if (isCorrect) {
      setTimeout(() => onComplete('correct'), 900)
    }
  }

  const handleRetry = () => {
    setSelected(null)
    setConfirmed(false)
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-7 flex flex-col gap-7">
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-teal-600 bg-teal-50 px-3 py-1 rounded-full mb-4">
          Exercise 3 — Word Quiz
        </span>
        <h2 className="text-xl font-bold text-slate-800 leading-snug">
          Which word starts with a strong R sound?
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Listen for the initial consonant — feel it start at the back.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {OPTIONS.map((word, i) => {
          const isSelected = selected === i
          const isRight = confirmed && i === CORRECT_INDEX
          const isWrong = confirmed && isSelected && i !== CORRECT_INDEX

          return (
            <motion.button
              key={word}
              onClick={() => handleSelect(i)}
              whileTap={{ scale: 0.98 }}
              className={`w-full text-left px-5 py-4 rounded-2xl border-2 text-base font-semibold transition-all ${
                isRight
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : isWrong
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : isSelected
                  ? 'border-indigo-400 bg-indigo-50 text-indigo-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{word}</span>
                {isRight && <CheckBadge />}
                {isWrong && <SoftX />}
              </div>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence>
        {confirmed && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-xl px-4 py-3 text-sm ${
              isCorrect ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}
          >
            {isCorrect
              ? 'Correct! Rabbit begins with a strong, clear R sound.'
              : 'Close — Rabbit is the one with the R sound. Try once more.'}
            {!isCorrect && (
              <button
                onClick={handleRetry}
                className="block mt-2 text-amber-600 font-semibold underline underline-offset-2 text-xs"
              >
                Try again
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!confirmed && (
        <motion.button
          onClick={handleConfirm}
          disabled={selected === null}
          whileTap={{ scale: 0.97 }}
          className={`w-full py-4 rounded-2xl font-semibold text-base transition-all ${
            selected !== null
              ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          Check answer
        </motion.button>
      )}
    </div>
  )
}

function CheckBadge() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

function SoftX() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  )
}
