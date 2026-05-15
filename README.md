# TopSpeech – R Sound Practice

A functional, interactive mobile-first Progressive Web App (PWA) prototype for daily speech therapy. Built as an engineering assignment for TopSpeech Health.

---

## Short Description

TopSpeech guides users through a 5-exercise daily lesson focused on the R sound (rhotacism). The app takes design cues from Duolingo's short-session format, but reimagines them with a calm, clinically credible, and emotionally supportive experience appropriate for speech therapy — a context where the user is often vulnerable about their voice.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animation | Framer Motion |
| PWA | `vite-plugin-pwa` (Workbox-based) |
| Deploy target | Vercel (static) |
| Backend | None — fully static prototype |

---

## How to Run Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## How to Build

```bash
npm run build
```

The production-ready output is in the `dist/` folder. Includes the PWA service worker and manifest.

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Vite — no configuration needed.
4. Click **Deploy**.

The app will be live and installable as a PWA on mobile via the browser's "Add to Home Screen" prompt.

---

## Design Choices

**Palette:** Soft violet-to-indigo gradient background with pure white cards. Indigo (`#4f46e5`) is the primary action color — it reads as calm, clinical, and trustworthy without feeling cold. Emerald green for success, amber for gentle "try again" states (never harsh red).

**Typography:** Inter (Google Fonts) at system-ui fallback. Clean, legible at all sizes with strong hierarchy: extra-bold headings, medium body, small tracking-widest labels.

**Layout:** Single-column, max-w-sm, centered — effectively a phone-screen column on any device. Large touch targets (48px+ buttons) throughout.

**Animation:** Framer Motion slide-and-fade for card transitions, spring-scale for the icon on start/complete, staggered entrance on the mirror mode tips, pulsing ring on the recording button. All kept at under 300ms to feel snappy.

**Cards:** White, `rounded-3xl`, `shadow-sm` — feels like a physical card stack. Each card type has a color-coded badge (indigo, violet, teal, rose, sky) so the user can visually distinguish exercise types.

---

## Duolingo UX Learnings

### What was kept

- **Short card-based progression** — one focused task per screen removes overwhelm.
- **Visible progress bar** — smoothly advances after every completed card, giving a sense of momentum.
- **Rewarding completion moment** — the XP and streak display on the completion screen create a satisfying ritual.
- **Fast, tappable interactions** — no page loads, instant feedback, minimal friction.

### What was changed for speech therapy

| Duolingo convention | Change made | Reason |
|---|---|---|
| Harsh red "Wrong!" feedback | Replaced with amber, gentle copy ("Close — Rabbit is the one with the R sound") | Users are practicing something deeply personal; shame kills progress |
| Competitive XP pressure | XP is displayed as a reward, not a score to beat | Speech therapy progress is non-linear; pressure is counterproductive |
| Childish character animations | Replaced with clean waveform/sound iconography | Adult users deserve a premium, clinical aesthetic |
| Binary correct/incorrect | Added "try again" path in quiz + confidence check-in | Emotional state matters as much as accuracy |

---

## Innovation: Confidence Check-In

After each speaking-based exercise (Listen & Repeat, Word Practice, Sentence Practice), the app presents a **Confidence Check-In**: three buttons asking "How did that feel?" — Easy, Okay, or Hard.

Each selection shows an empathetic, non-judgmental response:
- **Easy** → "Great — your control is building."
- **Okay** → "Nice work. Steady practice matters."
- **Hard** → "That's completely normal. Let's keep it gentle."

**Why this matters:** Speech therapy involves vulnerability in a way that language learning does not. A user practicing the R sound is often self-conscious about something they've struggled with for years. Tracking emotional confidence — not only correctness — gives the app a richer signal about when to push and when to ease off. In a production version, this data would inform the difficulty curve and help the therapist understand a client's psychological state between sessions.

---

## Project Structure

```
src/
  components/
    cards/
      ListenRepeatCard.jsx     # Mock audio + waveform animation
      MirrorModeCard.jsx       # Tongue position visual guide
      WordQuizCard.jsx         # Multiple choice with gentle feedback
      WordPracticeCard.jsx     # Mock record + submit
      SentencePracticeCard.jsx # Multi-R sentence + mock record
    ConfidenceCheckIn.jsx      # Post-speaking emotional check
    CompleteScreen.jsx         # Celebration + stats
    FeedbackPanel.jsx          # Result display (correct / clear / try-again)
    LessonCard.jsx             # Card type router
    LessonScreen.jsx           # Lesson flow state machine
    ProgressBar.jsx            # Animated progress indicator
    StartScreen.jsx            # Intro + stats + CTA
  data/
    lessonData.js              # All lesson content in one place
  App.jsx                      # Screen-level router
  main.jsx
  index.css
public/
  icon-192.svg
  icon-512.svg
  favicon.svg
```

---

## Live Link

_To be added after deployment._

## GitHub Repository

_To be added._
