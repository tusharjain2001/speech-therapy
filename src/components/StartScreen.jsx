import { motion } from 'framer-motion'
import { lessonData } from '../data/lessonData'

export default function StartScreen({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 py-12">
      <motion.div
        className="w-full max-w-sm"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Brand icon */}
        <div className="flex justify-center mb-8">
          <motion.div
            className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center shadow-xl shadow-indigo-200"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4, type: 'spring', stiffness: 200 }}
          >
            <WaveIcon />
          </motion.div>
        </div>

        {/* Brand name */}
        <p className="text-center text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4">
          TopSpeech
        </p>

        {/* Title */}
        <h1 className="text-center text-3xl font-extrabold text-slate-800 mb-3 leading-tight">
          {lessonData.title}
        </h1>
        <p className="text-center text-slate-500 text-base leading-relaxed mb-8">
          {lessonData.subtitle}
        </p>

        {/* Stats row */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          <StatChip color="orange" label={`${lessonData.streakDays}-day streak`}>
            <FlameIcon />
          </StatChip>
          <StatChip color="blue" label={lessonData.estimatedTime}>
            <ClockIcon />
          </StatChip>
          <StatChip color="teal" label={`${lessonData.cards.length} exercises`}>
            <TargetIcon />
          </StatChip>
        </div>

        {/* Goal card */}
        <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm border border-slate-100">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-1">
            Today's Goal
          </p>
          <p className="text-slate-700 text-sm leading-relaxed">{lessonData.goal}</p>
        </div>

        {/* CTA */}
        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full bg-indigo-600 text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors"
        >
          Start Lesson
        </motion.button>

        <p className="text-center text-xs text-slate-400 mt-4">
          Part of your daily practice plan
        </p>
      </motion.div>
    </div>
  )
}

function StatChip({ color, label, children }) {
  const colors = {
    orange: 'bg-orange-50 text-orange-600',
    blue: 'bg-blue-50 text-blue-600',
    teal: 'bg-teal-50 text-teal-600',
  }
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${colors[color]}`}>
      {children}
      <span>{label}</span>
    </div>
  )
}

function WaveIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="4" y="13" width="5" height="10" rx="2.5" fill="white" opacity="0.7"/>
      <rect x="12" y="9" width="5" height="18" rx="2.5" fill="white"/>
      <rect x="20" y="11" width="5" height="14" rx="2.5" fill="white" opacity="0.9"/>
      <rect x="28" y="14" width="5" height="8" rx="2.5" fill="white" opacity="0.6"/>
    </svg>
  )
}

function FlameIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C9.5 7.5 11 10.5 9 13c-1 1.2-2 1.5-2 1.5S8.5 20 12 20s5-5.5 5-5.5-1-.3-2-1.5C13 11 14.5 7.5 12 2zm0 13a2 2 0 110 4 2 2 0 010-4z"/>
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 3"/>
    </svg>
  )
}

function TargetIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <circle cx="12" cy="12" r="5"/>
      <circle cx="12" cy="12" r="1" fill="currentColor"/>
    </svg>
  )
}
