
export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  family?: string;
  script?: string;
  speakers?: string;
  difficultyRating?: number; // 1 to 5 scale
  greetingSample?: string;
  greetingTranslit?: string;
  isTonal?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isTranscribing?: boolean;
  romanization?: string;
  ipa?: string;
  grammarCorrection?: {
    original: string;
    corrected: string;
    explanation: string;
    pronunciationTip?: string;
  };
  suggestedReplies?: string[];
}

export enum AppMode {
  HOME = 'HOME',
  LIVE_TUTOR = 'LIVE_TUTOR',
  CHAT_TUTOR = 'CHAT_TUTOR',
  PRONUNCIATION = 'PRONUNCIATION',
  QUICK_TRANSLATE = 'QUICK_TRANSLATE',
  ANALYTICS = 'ANALYTICS',
  DONATION_DASHBOARD = 'DONATION_DASHBOARD',
  VOCABULARY = 'VOCABULARY',
  QUIZ_ARENA = 'QUIZ_ARENA',
  CHALLENGES = 'CHALLENGES',
  PROFILE = 'PROFILE',
}

export interface LiveConnectionState {
  isConnected: boolean;
  isSpeaking: boolean;
  volume: number;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  icon: any; // Lucide icon component
  systemPrompt: string;
}

export interface WordScore {
  word: string;
  score: number; // 0 - 100
  phoneticIpa?: string;
  feedback?: string;
  stressCorrect?: boolean;
  articulatoryTip?: string;
}

export interface PronunciationResult {
  transcript: string;
  score: number;
  feedback: string;
  betterWay: string;
  grammarCorrect: boolean;
  ipa?: string;
  romanization?: string;
  words?: WordScore[];
  pitchAccuracy?: number;
  tonalFeedback?: string;
  articulatoryGuidance?: string;
}

export type DrillMode = 'sentence' | 'twister' | 'minimal_pairs' | 'custom' | 'vowels';

export interface VocabularyItem {
  id: string;
  word: string;
  nativeWord: string;
  meaning: string;
  ipa?: string;
  romanization?: string;
  language: string;
  languageCode: string;
  dateAdded: Date;
  masteryLevel: number; // 1 to 5
}

export interface TranslationHistoryItem {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLang: string;
  targetLang: string;
  timestamp: Date;
  isFavorite?: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: any; 
  color: string;
  unlocked: boolean;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string; // URL or initials or emoji avatar
  joinedDate: Date;
  bio?: string;
  nativeLanguage?: string;
  dailyGoalXP?: number;
}

export interface Quest {
  id: string;
  task: string;
  type: 'chat' | 'speak' | 'translate';
  target: number;
  current: number;
  xpReward: number;
  completed: boolean;
}

export interface StorySegment {
  text: string;
  translation: string;
  options: { text: string; nextPlotPoint: string }[];
}

export interface CulturalFact {
  fact: string;
  context: string;
  type: 'fun_fact' | 'etiquette' | 'idiom';
}

export interface LevelChallenge {
    question: string;
    options: string[];
    correctAnswer: number;
}

export interface DailyLesson {
    word: string;
    pronunciation: string;
    meaning: string;
    tip: string;
}

export type ExerciseType = 'match' | 'assemble' | 'quiz' | 'listen' | 'speak';

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  // For Match
  pairs?: { word: string; match: string }[];
  // For Assemble/Listen
  correctSentence?: string;
  jumbledWords?: string[];
  // For Quiz
  options?: string[];
  correctOption?: number; // index
  // For Speak
  targetPhrase?: string;
  phoneticGuide?: string;
  // For Listen
  listeningAudioText?: string;
}

export interface Lesson {
  id: string;
  title: string;
  exercises: Exercise[];
  xpReward: number;
}

export interface DonationRecord {
    id: string;
    donorName: string;
    amount: number;
    currency: 'INR' | 'USD';
    method: string;
    date: Date;
    status: 'success' | 'failed' | 'pending';
    isRecurring: boolean;
}

export type UiLanguage = 'en' | 'es' | 'fr' | 'hi';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export interface BossBattleStage {
    id: 'vocab' | 'grammar' | 'speak';
    type: 'match' | 'assemble' | 'quiz' | 'listen';
    question: string;
    options?: string[];
    correctOption?: number;
    pairs?: { word: string; match: string }[];
    jumbledWords?: string[];
    correctSentence?: string;
    targetPhrase?: string;
}

export type QuizMode = 'multiple-choice' | 'listening' | 'sentence-builder' | 'speed-run' | 'ai-custom';

export interface QuizQuestion {
    id: string;
    type: 'multiple-choice' | 'listening' | 'sentence-builder' | 'true-false';
    question: string;
    targetLanguage: string;
    targetLanguageCode: string;
    options: string[];
    correctAnswer: string | number; // option text or index
    explanation: string;
    audioText?: string;
    phonetic?: string;
    romanization?: string;
    context?: string;
}

export interface QuizResult {
    totalQuestions: number;
    correctCount: number;
    xpEarned: number;
    gemsEarned: number;
    accuracy: number;
    heartsLeft: number;
    date: Date;
    quizMode: QuizMode;
}

export interface DailyQuestItem {
    id: string;
    title: string;
    description: string;
    category: 'quiz' | 'sprint' | 'speak' | 'translate' | 'streak';
    target: number;
    current: number;
    xpReward: number;
    gemReward: number;
    completed: boolean;
    claimed: boolean;
    icon: string;
}

export interface BossData {
    id: string;
    name: string;
    title: string;
    avatar: string;
    element: string;
    maxHp: number;
    currentHp: number;
    dialogue: {
        intro: string;
        attack: string;
        hit: string;
        defeat: string;
    };
    rewardXp: number;
    rewardGems: number;
}

export type LeagueTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Master';

