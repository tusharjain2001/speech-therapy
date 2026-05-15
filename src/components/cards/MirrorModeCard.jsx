import { motion } from 'framer-motion'

export default function MirrorModeCard({ onComplete }) {
  const tips = [
    { label: 'Tongue', detail: 'Gently lifted toward the roof of the mouth' },
    { label: 'Lips', detail: 'Relaxed, slightly apart — no tension' },
    { label: 'Jaw', detail: 'Steady and comfortable, not clenched' },
  ]

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-7 flex flex-col gap-7">
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-violet-500 bg-violet-50 px-3 py-1 rounded-full mb-4">
          Exercise 2 — Mirror Mode
        </span>
        <h2 className="text-xl font-bold text-slate-800 leading-snug">
          Check your tongue position.
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Use a mirror if you have one — it helps your brain register the correct shape.
        </p>
      </div>

      <div className="bg-linear-to-br from-violet-50 to-indigo-50 rounded-2xl p-5 border border-violet-100">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
            <EyeIcon />
          </div>
          <p className="text-sm font-semibold text-violet-700">Tongue Position Guide</p>
        </div>

        <div className="flex flex-col gap-3">
          {tips.map(({ label, detail }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 }}
              className="flex gap-3 items-start"
            >
              <div className="mt-0.5 w-5 h-5 rounded-full bg-violet-200 flex items-center justify-center shrink-0">
                <span className="text-violet-700 text-xs font-bold">{i + 1}</span>
              </div>
              <div>
                <span className="text-sm font-semibold text-slate-700">{label}: </span>
                <span className="text-sm text-slate-500">{detail}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
        <p className="text-xs text-amber-700">
          <strong>Tip:</strong> Say "err" softly and notice where your tongue goes naturally. That's your starting point.
        </p>
      </div>

      <motion.button
        onClick={() => onComplete('success')}
        whileTap={{ scale: 0.97 }}
        className="w-full py-4 rounded-2xl font-semibold text-base bg-indigo-600 text-white shadow-md hover:bg-indigo-700 transition-colors"
      >
        I'm ready
      </motion.button>
    </div>
  )
}

function EyeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  )
}
