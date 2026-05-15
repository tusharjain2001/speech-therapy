import { motion } from 'framer-motion'

const FEEDBACK_CONFIG = {
  clear: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    icon: <SuccessIcon />,
    heading: 'Clear',
    message: 'Your R sound came through nicely. Keep that shape in mind.',
    headingColor: 'text-emerald-700',
    messageColor: 'text-emerald-600',
  },
  'try-again': {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: <GentleIcon />,
    heading: 'Almost there',
    message: "Let's try that once more — take a slow breath and go gently.",
    headingColor: 'text-amber-700',
    messageColor: 'text-amber-600',
  },
  correct: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    icon: <SuccessIcon />,
    heading: 'Correct!',
    message: 'Rabbit begins with a strong, clean R sound. Well spotted.',
    headingColor: 'text-emerald-700',
    messageColor: 'text-emerald-600',
  },
  incorrect: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: <GentleIcon />,
    heading: 'Not quite',
    message: "Rabbit is the one that starts with R. It's subtle — no worries.",
    headingColor: 'text-amber-700',
    messageColor: 'text-amber-600',
  },
  success: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    icon: <SparkleIcon />,
    heading: 'Well done!',
    message: 'Keep that rhythm going — you are building real progress.',
    headingColor: 'text-emerald-700',
    messageColor: 'text-emerald-600',
  },
}

export default function FeedbackPanel({ result, onContinue }) {
  const config = FEEDBACK_CONFIG[result] ?? FEEDBACK_CONFIG.success

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`rounded-3xl border p-7 flex flex-col gap-6 ${config.bg} ${config.border}`}
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center">
          {config.icon}
        </div>
        <div>
          <p className={`text-xl font-bold ${config.headingColor}`}>{config.heading}</p>
          <p className={`text-sm mt-1 leading-relaxed ${config.messageColor}`}>{config.message}</p>
        </div>
      </div>

      <motion.button
        onClick={onContinue}
        whileTap={{ scale: 0.97 }}
        className="w-full py-4 rounded-2xl font-semibold text-base bg-indigo-600 text-white shadow-md hover:bg-indigo-700 transition-colors"
      >
        Continue
      </motion.button>
    </motion.div>
  )
}

function SuccessIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

function GentleIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="#059669" aria-hidden="true">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
    </svg>
  )
}
