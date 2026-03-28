import { ActorSubclass } from '@dfinity/agent';

export interface Challenge {
  id: bigint;
  text: string;
  category: string;
}

export interface Affirmation {
  id: bigint;
  text: string;
}

export interface FAQEntry {
  id: bigint;
  question: string;
  answer: string;
}

export interface BusinessConfig {
  name: string;
  persona: string;
  greeting: string;
}

export interface UserProgress {
  userId: string;
  streak: bigint;
  totalCompletions: bigint;
  lastCompletionDate: string;
  completedChallengeIds: bigint[];
}

export interface ChatMessage {
  role: string;
  content: string;
  timestamp: bigint;
  emotion: [] | [string];
}

export interface EmotionResult {
  emotion: string;
  intensity: bigint;
  suggestions: string[];
}

export interface _SERVICE {
  getChallenges: () => Promise<Challenge[]>;
  addChallenge: (text: string, category: string) => Promise<Challenge>;
  updateChallenge: (id: bigint, text: string, category: string) => Promise<boolean>;
  removeChallenge: (id: bigint) => Promise<boolean>;
  getAffirmations: () => Promise<Affirmation[]>;
  addAffirmation: (text: string) => Promise<Affirmation>;
  removeAffirmation: (id: bigint) => Promise<boolean>;
  getUserProgress: (userId: string) => Promise<UserProgress>;
  markChallengeComplete: (userId: string, challengeId: bigint) => Promise<UserProgress>;
  resetDailyProgress: (userId: string) => Promise<void>;
  getBusinessConfig: () => Promise<[] | [BusinessConfig]>;
  saveBusinessConfig: (name: string, persona: string, greeting: string) => Promise<BusinessConfig>;
  getFAQEntries: () => Promise<FAQEntry[]>;
  addFAQEntry: (question: string, answer: string) => Promise<FAQEntry>;
  updateFAQEntry: (id: bigint, question: string, answer: string) => Promise<boolean>;
  removeFAQEntry: (id: bigint) => Promise<boolean>;
  getChatHistory: (userId: string) => Promise<ChatMessage[]>;
  addChatMessage: (userId: string, role: string, content: string, emotion: [] | [string]) => Promise<void>;
  detectEmotion: (text: string) => Promise<EmotionResult>;
  sendAIMessage: (userMessage: string, mode: string, language: string, businessName: string, businessPersona: string) => Promise<string>;
}

export declare const backend: ActorSubclass<_SERVICE>;
