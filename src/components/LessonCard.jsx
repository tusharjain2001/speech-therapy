import ListenRepeatCard from './cards/ListenRepeatCard'
import MirrorModeCard from './cards/MirrorModeCard'
import WordQuizCard from './cards/WordQuizCard'
import WordPracticeCard from './cards/WordPracticeCard'
import SentencePracticeCard from './cards/SentencePracticeCard'

const CARD_MAP = {
  'listen-repeat': ListenRepeatCard,
  'mirror-mode': MirrorModeCard,
  'word-quiz': WordQuizCard,
  'word-practice': WordPracticeCard,
  'sentence-practice': SentencePracticeCard,
}

export default function LessonCard({ card, onComplete }) {
  const CardComponent = CARD_MAP[card.type]
  if (!CardComponent) return null
  return <CardComponent card={card} onComplete={onComplete} />
}
