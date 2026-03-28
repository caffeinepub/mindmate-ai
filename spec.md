# MindMate AI

## Current State
New project. Empty workspace with scaffolded Motoko actor and no frontend beyond boilerplate.

## Requested Changes (Diff)

### Add
- **Emotion Detection Engine**: Analyze text input to detect emotions (stress, anxiety, joy, confusion, confidence). Return emotion label + intensity score. Suggest relief actions per emotion.
- **AI Friend Mode (Personal Chat)**: Conversational chat interface with empathetic AI responses via HTTP outcalls to an LLM API. Multi-language detection and response.
- **Smart Customer Response Agent (Business Mode)**: Business-configurable chat agent with FAQ/knowledge base, persona settings, appointment booking support.
- **Confidence Booster System**: Daily affirmations list, micro-challenges with completion tracking, streak counter, progress history. All stored in Motoko backend.
- **Voice AI Interaction**: Browser Web Speech API integration for voice input (STT) and speech synthesis (TTS) on chat interfaces.
- **Dashboard & Navigation**: Sidebar navigation with Personal Mode, Business Mode, Confidence Tracker, Settings, and Admin Panel sections.
- **Content Management Panel (Admin)**: UI to add/edit/remove FAQ entries, configure business agent persona, manage micro-challenges and affirmations.
- **Backend storage**: User progress records (streaks, completed challenges), challenge definitions, affirmation entries, business config (name, persona, FAQ entries), chat history stubs.

### Modify
- Main Motoko actor to expose all backend APIs listed below.

### Remove
- Nothing (new project).

## Implementation Plan

### Backend (Motoko)
- Types: Emotion, ChatMessage, Challenge, Affirmation, BusinessConfig, FAQEntry, UserProgress
- Stable storage: challenges, affirmations, businessConfigs, userProgress maps
- APIs:
  - `getChallenges()` / `addChallenge(text)` / `removeChallenge(id)` / `updateChallenge(id, text)`
  - `getAffirmations()` / `addAffirmation(text)` / `removeAffirmation(id)`
  - `getUserProgress(userId)` / `markChallengeComplete(userId, challengeId)` / `resetDailyProgress(userId)`
  - `getStreak(userId)` / `incrementStreak(userId)`
  - `getBusinessConfig()` / `saveBusinessConfig(config)`
  - `getFAQEntries()` / `addFAQEntry(q, a)` / `removeFAQEntry(id)` / `updateFAQEntry(id, q, a)`
  - `sendAIMessage(message, mode, language)` -- HTTP outcall to LLM, returns AI reply
  - `detectEmotion(text)` -- simple keyword-based emotion scoring, returns emotion + intensity

### Frontend (React + TypeScript + Tailwind)
- App shell: sidebar nav, routing between 5 sections
- Personal Mode: chat UI with emotion badge overlay, voice input/output buttons, relief action cards
- Business Mode: chat UI with business persona header, FAQ quick-replies
- Confidence Tracker: affirmations carousel, challenges list with checkboxes, streak display, progress bar
- Admin Panel: tabs for Challenges, Affirmations, Business Config, FAQ management with CRUD forms
- Settings: voice toggle, language preference, persona customization
- Shared: EmotionDisplay component, VoiceButton component, ChatBubble component
