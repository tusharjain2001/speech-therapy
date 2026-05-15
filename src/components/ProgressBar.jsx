import { motion } from 'framer-motion'

export default function ProgressBar({ value }) {
  const pct = Math.min(100, Math.max(0, value * 100))

  return (
    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <motion.div
        className="h-full rounded-full bg-linear-to-r from-indigo-500 to-violet-500"
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
    </div>
  )
}
