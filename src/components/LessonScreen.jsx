import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { lessonData } from '../data/lessonData'
import ProgressBar from './ProgressBar'
import LessonCard from './LessonCard'
import FeedbackPanel from './FeedbackPanel'
import ConfidenceCheckIn from './ConfidenceCheckIn'

const SLIDE = {
  initial: { opacity: 0, x: 28 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -28 },
  transition: { duration: 0.28, ease: 'easeInOut' },
}

const FADE = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.22 },
}

export default function LessonScreen({ onComplete }) {
  const [cardIndex, setCardIndex] = useState(0)
  const [phase, setPhase] = useState('interaction') // interaction | feedback | confidence
  const [result, setResult] = useState(null)

  const cards = lessonData.cards
  const card = cards[cardIndex]
  const progressValue =
    phase === 'interaction' ? cardIndex / cards.length : (cardIndex + 1) / cards.length

  const handleCardComplete = (cardResult) => {
    setResult(cardResult)
    setPhase('feedback')
  }

  const handleFeedbackContinue = () => {
    if (card.hasConfidenceCheck) {
      setPhase('confidence')
    } else {
      advance()
    }
  }

  const handleConfidenceContinue = () => advance()

  const advance = () => {
    if (cardIndex < cards.length - 1) {
      setCardIndex((prev) => prev + 1)
      setPhase('interaction')
      setResult(null)
    } else {
      onComplete()
    }
  }

  return (
    <div className="min-h-screen flex flex-col max-w-sm mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <ProgressBar value={progressValue} />
        <p className="text-center text-xs text-slate-400 font-medium mt-2">
          Exercise {cardIndex + 1} of {cards.length}
        </p>
      </div>

      {/* Content area with animated transitions */}
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {/* Outer: slide on card change */}
          <motion.div
            key={cardIndex}
            {...SLIDE}
            className="flex flex-col flex-1"
          >
            <AnimatePresence mode="wait">
              {phase === 'interaction' && (
                <motion.div key="interaction" {...FADE}>
                  <LessonCard card={card} onComplete={handleCardComplete} />
                </motion.div>
              )}

              {phase === 'feedback' && (
                <motion.div key="feedback" {...FADE}>
                  <FeedbackPanel result={result} onContinue={handleFeedbackContinue} />
                </motion.div>
              )}

              {phase === 'confidence' && (
                <motion.div key="confidence" {...FADE}>
                  <ConfidenceCheckIn onContinue={handleConfidenceContinue} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
