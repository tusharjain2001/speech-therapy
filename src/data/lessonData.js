export const lessonData = {
  title: "Today's R Practice",
  subtitle: 'A short guided lesson to build confidence with the R sound.',
  estimatedTime: '~5 min',
  streakDays: 3,
  goal: 'Practice 5 R-sound exercises',
  xpReward: 20,
  cards: [
    { id: 1, type: 'listen-repeat', hasConfidenceCheck: true },
    { id: 2, type: 'mirror-mode', hasConfidenceCheck: false },
    { id: 3, type: 'word-quiz', hasConfidenceCheck: false },
    { id: 4, type: 'word-practice', hasConfidenceCheck: true },
    { id: 5, type: 'sentence-practice', hasConfidenceCheck: true },
  ],
  confidenceResponses: {
    easy: 'Great — your control is building.',
    okay: 'Nice work. Steady practice matters.',
    hard: "That's completely normal. Let's keep it gentle.",
  },
}
