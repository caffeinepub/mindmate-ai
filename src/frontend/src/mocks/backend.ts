import type { backendInterface } from '../backend';
import type {
  Challenge, Affirmation, FAQEntry, BusinessConfig,
  UserProgress, EmotionResult
} from '../types/backend';

let challenges: Challenge[] = [
  { id: BigInt(1), text: 'Talk to 1 new person today', category: 'social' },
  { id: BigInt(2), text: 'Take a 10-minute walk outside', category: 'physical' },
  { id: BigInt(3), text: 'Write 3 things you are grateful for', category: 'mindfulness' },
  { id: BigInt(4), text: 'Do 5 minutes of deep breathing', category: 'wellness' },
  { id: BigInt(5), text: 'Send a kind message to a friend', category: 'social' },
];

let affirmations: Affirmation[] = [
  { id: BigInt(1), text: 'I am capable of handling anything that comes my way.' },
  { id: BigInt(2), text: 'I choose peace and positivity today.' },
  { id: BigInt(3), text: 'My potential is limitless.' },
  { id: BigInt(4), text: 'I am worthy of love and kindness.' },
  { id: BigInt(5), text: 'Every day I grow stronger and more resilient.' },
];

let faqs: FAQEntry[] = [
  { id: BigInt(1), question: 'What are your business hours?', answer: 'We are open Monday-Friday 9am-6pm.' },
  { id: BigInt(2), question: 'How can I contact support?', answer: 'Email us at support@business.com or call +1-800-0000.' },
];

let businessConfig: BusinessConfig | null = {
  name: 'My Business',
  persona: 'Friendly, professional, and helpful customer service agent.',
  greeting: 'Hello! How can I assist you today?',
};

const userProgress: Record<string, UserProgress> = {};

function detectEmotionLocal(text: string): EmotionResult {
  const lower = text.toLowerCase();
  if (/stress|overwhelm|pressure|too much|exhausted/.test(lower))
    return { emotion: 'stress', intensity: BigInt(75), suggestions: ['Try box breathing', 'Take a break', 'Prioritize your tasks', 'Stretch for 2 minutes'] };
  if (/anxious|nervous|worry|scared|fear|meeting|interview/.test(lower))
    return { emotion: 'anxiety', intensity: BigInt(70), suggestions: ['Take 3 deep breaths', 'Ground yourself: name 5 things you see', 'Remember past successes', 'Write your worries down'] };
  if (/sad|low|depress|unhappy|lonely|hopeless|down/.test(lower))
    return { emotion: 'sadness', intensity: BigInt(65), suggestions: ['Reach out to someone', 'Do something small that brings joy', 'Allow yourself to feel', 'Listen to uplifting music'] };
  if (/confused|lost|unclear|unsure|what should/.test(lower))
    return { emotion: 'confusion', intensity: BigInt(60), suggestions: ['Break it into small steps', 'Write what you know vs don\'t know', 'Ask for help', 'Take a short break'] };
  if (/happy|excited|great|wonderful|amazing|love|fantastic|awesome/.test(lower))
    return { emotion: 'joy', intensity: BigInt(90), suggestions: ['Share your happiness', 'Use this energy for a challenge', 'Write what makes you happy', 'Celebrate this moment!'] };
  if (/confident|ready|strong|capable|motivated/.test(lower))
    return { emotion: 'confidence', intensity: BigInt(85), suggestions: ['Channel this into action', 'Set a bold goal', 'Encourage someone else', 'Journal about your strength'] };
  return { emotion: 'calm', intensity: BigInt(50), suggestions: ['Maintain this balance', 'Practice gratitude', 'Check in with a friend', 'Take a mindful moment'] };
}

const empathyReplies: Record<string, string[]> = {
  stress: [
    "I can hear that you\'re feeling overwhelmed. Let\'s take it one step at a time together. What feels most urgent right now?",
    "It sounds like you\'re carrying a lot. That\'s okay — you don\'t have to handle everything at once. Want to talk through what\'s weighing on you?",
  ],
  anxiety: [
    "I understand you\'re feeling nervous. That\'s completely valid. Take a deep breath with me — you\'ve handled tough situations before, and you\'ve got this.",
    "Feeling anxious is tough, but it also means you care deeply. Let\'s think through this together — what specifically feels most uncertain?",
  ],
  sadness: [
    "I\'m really sorry you\'re feeling this way. It\'s okay to not be okay sometimes. I\'m here with you — would you like to talk about what happened?",
    "It takes courage to acknowledge sadness. You don\'t have to face this alone. What would make you feel even a tiny bit better right now?",
  ],
  confusion: [
    "It\'s okay to feel confused — it just means you\'re working through something complex. Let\'s break it down together. What part feels most unclear?",
    "Confusion is the start of understanding! Let\'s untangle this step by step. Can you tell me more about what\'s puzzling you?",
  ],
  joy: [
    "That\'s wonderful to hear! Your positive energy is contagious. What\'s been making you feel so great? Let\'s celebrate it!",
    "You deserve every bit of that happiness! Keep this momentum going — what\'s next on your exciting journey?",
  ],
  confidence: [
    "I love that energy! You sound ready to take on the world. What bold goal are you going to tackle with that confidence?",
    "That\'s the spirit! Your confidence is inspiring. Use this momentum — what\'s the first step toward your next big thing?",
  ],
  calm: [
    "It\'s great that you\'re feeling balanced. That inner peace is valuable — how can I help you make the most of this calm moment?",
    "A calm mind is a powerful mind. What would you like to focus on today while you\'re in this peaceful headspace?",
  ],
};

export const mockBackend: backendInterface & Record<string, unknown> = {
  _initializeAccessControlWithSecret: async () => {},
  getCallerUserRole: async () => ({ user: null }),
  assignCallerUserRole: async () => {},
  isCallerAdmin: async () => true,

  getChallenges: async () => challenges,
  addChallenge: async (text: string, category: string) => {
    const id = BigInt(challenges.length + 10);
    const c = { id, text, category };
    challenges = [...challenges, c];
    return c;
  },
  updateChallenge: async (id: bigint, text: string, category: string) => {
    challenges = challenges.map(c => c.id === id ? { ...c, text, category } : c);
    return true;
  },
  removeChallenge: async (id: bigint) => {
    challenges = challenges.filter(c => c.id !== id);
    return true;
  },
  getAffirmations: async () => affirmations,
  addAffirmation: async (text: string) => {
    const id = BigInt(affirmations.length + 10);
    const a = { id, text };
    affirmations = [...affirmations, a];
    return a;
  },
  removeAffirmation: async (id: bigint) => {
    affirmations = affirmations.filter(a => a.id !== id);
    return true;
  },
  getUserProgress: async (userId: string) => {
    return userProgress[userId] ?? {
      userId, streak: BigInt(7), totalCompletions: BigInt(23),
      lastCompletionDate: '', completedChallengeIds: []
    };
  },
  markChallengeComplete: async (userId: string, challengeId: bigint) => {
    const existing = userProgress[userId] ?? {
      userId, streak: BigInt(7), totalCompletions: BigInt(23),
      lastCompletionDate: '', completedChallengeIds: [] as bigint[]
    };
    const alreadyDone = existing.completedChallengeIds.includes(challengeId);
    const updated = {
      ...existing,
      totalCompletions: alreadyDone ? existing.totalCompletions : existing.totalCompletions + BigInt(1),
      completedChallengeIds: alreadyDone ? existing.completedChallengeIds : [...existing.completedChallengeIds, challengeId],
    };
    userProgress[userId] = updated;
    return updated;
  },
  resetDailyProgress: async (userId: string) => {
    if (userProgress[userId]) {
      userProgress[userId] = { ...userProgress[userId], completedChallengeIds: [] };
    }
  },
  getBusinessConfig: async () => businessConfig ? [businessConfig] : [],
  saveBusinessConfig: async (name: string, persona: string, greeting: string) => {
    businessConfig = { name, persona, greeting };
    return businessConfig;
  },
  getFAQEntries: async () => faqs,
  addFAQEntry: async (question: string, answer: string) => {
    const id = BigInt(faqs.length + 10);
    const entry = { id, question, answer };
    faqs = [...faqs, entry];
    return entry;
  },
  updateFAQEntry: async (id: bigint, question: string, answer: string) => {
    faqs = faqs.map(f => f.id === id ? { ...f, question, answer } : f);
    return true;
  },
  removeFAQEntry: async (id: bigint) => {
    faqs = faqs.filter(f => f.id !== id);
    return true;
  },
  getChatHistory: async () => [],
  addChatMessage: async () => {},
  detectEmotion: async (text: string) => detectEmotionLocal(text),
  sendAIMessage: async (userMessage: string, mode: string) => {
    await new Promise(r => setTimeout(r, 800));
    const lower = userMessage.toLowerCase();
    let emotionKey = 'calm';
    if (/stress|overwhelm|pressure/.test(lower)) emotionKey = 'stress';
    else if (/anxious|nervous|worry|scared|meeting|interview/.test(lower)) emotionKey = 'anxiety';
    else if (/sad|low|depress|lonely/.test(lower)) emotionKey = 'sadness';
    else if (/confused|lost|unclear/.test(lower)) emotionKey = 'confusion';
    else if (/happy|great|wonderful|excited|amazing/.test(lower)) emotionKey = 'joy';
    else if (/confident|ready|strong|capable/.test(lower)) emotionKey = 'confidence';
    const replies = empathyReplies[emotionKey];
    if (mode === 'business') {
      return `Thank you for reaching out! ${businessConfig?.greeting ?? ''} How can I assist you today?`;
    }
    return replies[Math.floor(Math.random() * replies.length)];
  },
};
