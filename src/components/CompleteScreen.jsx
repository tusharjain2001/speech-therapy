import { motion } from 'framer-motion'
import { lessonData } from '../data/lessonData'

export default function CompleteScreen({ onRestart, onDone }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 py-12">
      <motion.div
        className="w-full max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Celebration ring */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <motion.div
              className="w-28 h-28 rounded-full bg-indigo-100"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center shadow-xl shadow-indigo-200"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                <StarIcon />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Heading */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-3xl font-extrabold text-slate-800 mb-2">Lesson Complete</h1>
          <p className="text-slate-500 text-base">
            You practiced {lessonData.cards.length} R-sound exercises today.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex gap-4 mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 text-center">
            <p className="text-3xl font-extrabold text-indigo-600">+{lessonData.xpReward}</p>
            <p className="text-xs font-semibold text-slate-500 mt-0.5 uppercase tracking-wider">XP earned</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 text-center">
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <FlameIcon />
              <p className="text-3xl font-extrabold text-orange-500">{lessonData.streakDays}</p>
            </div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Day streak</p>
          </div>
        </motion.div>

        {/* Encouragement */}
        <motion.div
          className="bg-indigo-50 border border-indigo-100 rounded-2xl px-5 py-4 mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-indigo-700 leading-relaxed font-medium">
            Consistency is the most powerful tool in speech therapy. See you tomorrow.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <motion.button
            onClick={onRestart}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-2xl font-bold text-base bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors"
          >
            Practice Again
          </motion.button>
          <motion.button
            onClick={onDone}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-2xl font-semibold text-base bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors"
          >
            Done for Today
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}

function StarIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  )
}

function FlameIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#f97316" aria-hidden="true">
      <path d="M12 2C9.5 7.5 11 10.5 9 13c-1 1.2-2 1.5-2 1.5S8.5 20 12 20s5-5.5 5-5.5-1-.3-2-1.5C13 11 14.5 7.5 12 2zm0 13a2 2 0 110 4 2 2 0 010-4z"/>
    </svg>
  )
}
