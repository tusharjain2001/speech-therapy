import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StartScreen from './components/StartScreen'
import LessonScreen from './components/LessonScreen'
import CompleteScreen from './components/CompleteScreen'

const screenVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export default function App() {
  const [screen, setScreen] = useState('start') // start | lesson | complete

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(150deg, #f5f3ff 0%, #eef2ff 45%, #f0fdf4 100%)' }}>
      <AnimatePresence mode="wait">
        {screen === 'start' && (
          <motion.div key="start" variants={screenVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <StartScreen onStart={() => setScreen('lesson')} />
          </motion.div>
        )}

        {screen === 'lesson' && (
          <motion.div key="lesson" variants={screenVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <LessonScreen onComplete={() => setScreen('complete')} />
          </motion.div>
        )}

        {screen === 'complete' && (
          <motion.div key="complete" variants={screenVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <CompleteScreen
              onRestart={() => setScreen('lesson')}
              onDone={() => setScreen('start')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
