
import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Menu, ChevronRight, ChevronLeft, Globe, Search, Users, Zap, Trophy, Flame, Award, ArrowLeft, LayoutDashboard, Crown, Star, Heart, TrendingUp, X, Copy, Check, Smartphone, QrCode, CreditCard, Landmark, Wallet, Loader2, ArrowUp, ArrowDown, GraduationCap, Map, Filter, LayoutGrid, List as ListIcon, ChevronDown, PlayCircle, BookOpen, Target, Calendar, Medal, LogOut, RotateCcw, Shield, CheckCircle, User as UserIcon, AlertCircle, Pencil, Sword, Brain, Lightbulb, PartyPopper, Rocket, Compass, Volume2, Gem, MessageCircle, Mic, DollarSign, PieChart, Power } from 'lucide-react';
import { GoogleGenAI, Type, Modality } from '@google/genai';
import { INDIAN_LANGUAGES, ASIAN_LANGUAGES, MIDDLE_EASTERN_LANGUAGES, EUROPEAN_LANGUAGES, AFRICAN_LANGUAGES, AMERICAS_LANGUAGES, OCEANIAN_LANGUAGES, UI_LANGUAGES, DICTIONARY, MOCK_BADGES, LEADERBOARD_DATA, APP_FEATURES, FOOTER_LINKS, DAILY_QUESTS, MODEL_FLASH_LITE, MODEL_TTS } from './constants';
import { Language, AppMode, UiLanguage, Badge, DifficultyLevel, User, Quest, CulturalFact, DonationRecord, LeaderboardEntry } from './types';
import { auth, logoutUser, syncUserProgressToCloud, loadUserProgressFromCloud, saveDonationToCloud, loadLeaderboardFromCloud, testFirestoreConnection, loadVocabularyFromCloud, loadTranslationsFromCloud } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import LiveTutor from './components/LiveTutor';
import ChatTutor from './components/ChatTutor';
import PronunciationCoach from './components/PronunciationCoach';
import QuickTranslator from './components/QuickTranslator';
import StoryAdventure from './components/StoryAdventure';
import AuthScreen from './components/AuthScreen';
import LessonRunner from './components/LessonRunner';
import PaymentGateway from './components/PaymentGateway';
import MobileAppModal from './components/MobileAppModal';
import PWAInstallButton from './components/PWAInstallButton';
import OfflineIndicator from './components/OfflineIndicator';
import SearchModal from './components/SearchModal';
import RewardsShopModal from './components/RewardsShopModal';
import GamificationBar from './components/GamificationBar';
import QuizArena from './components/QuizArena';
import ChallengesArena from './components/ChallengesArena';
import { ProfileSection } from './components/ProfileSection';
import FlashcardReviewModal from './components/FlashcardReviewModal';
import { ALL_LANGUAGES } from './constants';
import { QuizResult, VocabularyItem } from './types';
import { base64ToUint8Array, convertPCM16ToAudioBuffer, playSoundEffect, speakBrowserSpeech } from './utils/audioUtils';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface LevelChallenge {
    question: string;
    options: string[];
    correctAnswer: number;
}

interface DailyLesson {
    word: string;
    pronunciation: string;
    meaning: string;
    tip: string;
}

interface BossBattleStage {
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

export const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [sessionStarted, setSessionStarted] = useState<boolean>(false);
  const [savedAccount, setSavedAccount] = useState<User | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [appMode, setAppMode] = useState<AppMode>(AppMode.HOME);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeUsers, setActiveUsers] = useState(42893);
  const [totalVisits, setTotalVisits] = useState(2584102);
  const [uiLanguage, setUiLanguage] = useState<UiLanguage>('en');

  const [toasts, setToasts] = useState<Toast[]>([]);
  const [xp, setXp] = useState(9850);
  const [dailyXP, setDailyXP] = useState(450); 
  const [streak, setStreak] = useState(4);
  const [hearts, setHearts] = useState(5);
  const [gems, setGems] = useState(1200);
  
  const [badges, setBadges] = useState<Badge[]>(MOCK_BADGES);
  const [quests, setQuests] = useState<Quest[]>(DAILY_QUESTS);
  
  const [userLevel, setUserLevel] = useState<DifficultyLevel>('Beginner');
  const [levelProgress, setLevelProgress] = useState(25); 
  const [isReadyToLevelUp, setIsReadyToLevelUp] = useState(false);
  
  // Boss Battle State
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  const [bossBattleData, setBossBattleData] = useState<BossBattleStage[]>([]);
  const [currentBattleStage, setCurrentBattleStage] = useState(0);
  const [challengeLoading, setChallengeLoading] = useState(false);
  
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationLevel, setCelebrationLevel] = useState<DifficultyLevel>('Beginner');

  const [dailyLesson, setDailyLesson] = useState<DailyLesson | null>(null);
  const [culturalFact, setCulturalFact] = useState<CulturalFact | null>(null);
  const [isLessonActive, setIsLessonActive] = useState(false);

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showScrollBottom, setShowScrollBottom] = useState(true);
  const languagesRef = useRef<HTMLDivElement>(null);
  
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [donationAmount, setDonationAmount] = useState<number>(500);
  const [donationHistory, setDonationHistory] = useState<DonationRecord[]>([]);
  const [showMobileModal, setShowMobileModal] = useState<boolean>(false);

  // Gamification & Search Modal State
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showRewardsShopModal, setShowRewardsShopModal] = useState(false);
  const [showFlashcardsModal, setShowFlashcardsModal] = useState(false);
  const [savedVocabulary, setSavedVocabulary] = useState<VocabularyItem[]>([]);
  const [hasStreakFreeze, setHasStreakFreeze] = useState(false);
  const [hasDoubleXP, setHasDoubleXP] = useState(false);
  const [vocabularyCount, setVocabularyCount] = useState<number>(24);
  const [translationsCount, setTranslationsCount] = useState<number>(38);

  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [categorySearchTerms, setCategorySearchTerms] = useState<Record<string, string>>({});

  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const [heroIndex, setHeroIndex] = useState(0);
  const HERO_WORDS = ["Hindi", "Spanish", "French", "Japanese", "Anything"];

  const t = DICTIONARY[uiLanguage];
  const DAILY_GOAL = 1000;

  const [cloudLeaderboard, setCloudLeaderboard] = useState<LeaderboardEntry[]>([]);
  const syncTimeoutRef = useRef<any>(null);

  useEffect(() => {
    // Validate Firestore connection on boot as recommended by Firebase skill
    testFirestoreConnection();

    // Listen to Firebase Auth state
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const authUser: User = {
          id: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Learner',
          email: fbUser.email || '',
          joinedDate: new Date(fbUser.metadata.creationTime || Date.now()),
          avatar: fbUser.photoURL || undefined
        };
        setSavedAccount(authUser);
        localStorage.setItem('lingonova_user', JSON.stringify(authUser));

        // Load persisted stats from Firestore Database
        try {
          const cloudData = await loadUserProgressFromCloud(fbUser.uid);
          if (cloudData) {
            if (cloudData.name) authUser.name = cloudData.name;
            if (cloudData.avatar) authUser.avatar = cloudData.avatar;
            if (cloudData.bio) authUser.bio = cloudData.bio;
            if (cloudData.nativeLanguage) authUser.nativeLanguage = cloudData.nativeLanguage;
            if (cloudData.dailyGoalXP) authUser.dailyGoalXP = cloudData.dailyGoalXP;
            setSavedAccount({ ...authUser });
            localStorage.setItem('lingonova_user', JSON.stringify(authUser));

            if (typeof cloudData.xp === 'number') setXp(cloudData.xp);
            if (typeof cloudData.dailyXP === 'number') setDailyXP(cloudData.dailyXP);
            if (typeof cloudData.streak === 'number') setStreak(cloudData.streak);
            if (typeof cloudData.hearts === 'number') setHearts(cloudData.hearts);
            if (typeof cloudData.gems === 'number') setGems(cloudData.gems);
            if (cloudData.userLevel) setUserLevel(cloudData.userLevel);
            if (typeof cloudData.levelProgress === 'number') setLevelProgress(cloudData.levelProgress);
            if (cloudData.uiLanguage) setUiLanguage(cloudData.uiLanguage as UiLanguage);
          }
          // Fetch counts for profile deck
          loadVocabularyFromCloud(fbUser.uid).then(v => {
            if (v && v.length > 0) {
              setVocabularyCount(v.length);
              setSavedVocabulary(v);
            }
          }).catch(() => {});
          loadTranslationsFromCloud(fbUser.uid).then(t => {
            if (t && t.length > 0) setTranslationsCount(t.length);
          }).catch(() => {});
        } catch (err) {
          console.warn("Could not load cloud progress:", err);
        }
      } else {
        const session = localStorage.getItem('lingonova_user');
        if (session) {
          try {
            setSavedAccount(JSON.parse(session));
          } catch(e) {}
        }
      }
    });

    const browserLang = navigator.language.split('-')[0] as UiLanguage;
    if (UI_LANGUAGES.includes(browserLang)) setUiLanguage(browserLang);

    // Heart replenishment simulation
    const heartInterval = setInterval(() => {
        setHearts(prev => prev < 5 ? prev + 1 : prev);
    }, 300000); // Every 5 mins

    // Hero Text rotation
    const heroInterval = setInterval(() => {
        setHeroIndex(prev => (prev + 1) % HERO_WORDS.length);
    }, 3000);

    return () => {
        unsubscribe();
        clearInterval(heartInterval);
        clearInterval(heroInterval);
        if (activeSourceRef.current) try { activeSourceRef.current.stop(); } catch(e){}
        if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  // Fetch Firestore Leaderboard
  useEffect(() => {
    loadLeaderboardFromCloud().then(entries => {
      if (entries && entries.length > 0) {
        setCloudLeaderboard(entries);
      }
    });
  }, [xp]);

  // Debounced cloud synchronization to Firestore database when learner progresses
  useEffect(() => {
    if (!user) return;
    if (syncTimeoutRef.current) clearTimeout(syncTimeoutRef.current);
    syncTimeoutRef.current = setTimeout(() => {
      syncUserProgressToCloud(user.id, {
        xp,
        dailyXP,
        streak,
        hearts,
        gems,
        userLevel,
        levelProgress,
        selectedLanguageCode: selectedLanguage?.code,
        uiLanguage
      });
    }, 1500);

    return () => {
      if (syncTimeoutRef.current) clearTimeout(syncTimeoutRef.current);
    };
  }, [xp, dailyXP, streak, hearts, gems, userLevel, levelProgress, selectedLanguage, uiLanguage, user]);

  useEffect(() => {
    if (selectedLanguage) {
        generateDailyLesson();
        generateCulturalFact();
    }
  }, [selectedLanguage]);

  const playTTS = async (text: string, id: string) => {
    const cleanText = text.replace(/[*_~`#]/g, '').replace(/\[.*?\]/g, '').trim();
    if (!cleanText) return;

    if (activeSourceRef.current) {
        try { activeSourceRef.current.stop(); } catch(e){}
        activeSourceRef.current = null;
    }
    setPlayingAudioId(id);

    try {
        if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ latencyHint: 'interactive' });
        }
        if (audioContextRef.current.state === 'suspended') await audioContextRef.current.resume();

        const ctx = audioContextRef.current;
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        let response;
        let retries = 3;
        while (retries > 0) {
            try {
                response = await ai.models.generateContent({
                    model: MODEL_TTS,
                    contents: [{ role: 'user', parts: [{ text: cleanText }] }],
                    config: {
                        responseModalities: [Modality.AUDIO],
                        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } }
                    }
                });
                break;
            } catch (err: any) {
                if (err.message?.includes('503') || retries === 1) throw err;
                retries--;
                await new Promise(r => setTimeout(r, 1000));
            }
        }

        const ttsData = response?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (ttsData) {
            const bytes = base64ToUint8Array(ttsData);
            const buffer = convertPCM16ToAudioBuffer(bytes, ctx, 24000);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            activeSourceRef.current = source;
            source.onended = () => {
                if (activeSourceRef.current === source) {
                    setPlayingAudioId(null);
                    activeSourceRef.current = null;
                }
            };
            source.start(0);
        } else {
            await speakBrowserSpeech(cleanText, selectedLanguage?.code || 'en');
            setPlayingAudioId(null);
        }
    } catch (e) {
        try {
            await speakBrowserSpeech(cleanText, selectedLanguage?.code || 'en');
        } catch (err) {
            showToast("Audio unavailable", 'error');
        }
        setPlayingAudioId(null);
    }
  };

  const generateDailyLesson = async () => {
    if (!selectedLanguage) return;
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: MODEL_FLASH_LITE,
            contents: `Word of the Day & Grammar Tip for ${selectedLanguage.name} (${userLevel}). User speaks ${uiLanguage}. JSON: {word, pronunciation, meaning, tip}.`,
            config: { responseMimeType: 'application/json' }
        });
        const jsonStr = response.text?.replace(/```json\n?|\n?```/g, '') || '{}';
        setDailyLesson(JSON.parse(jsonStr));
    } catch (e) {}
  };

  const generateCulturalFact = async () => {
      if (!selectedLanguage) return;
      try {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          const response = await ai.models.generateContent({
              model: MODEL_FLASH_LITE,
              contents: `Cultural fact about ${selectedLanguage.name} culture. Language: ${uiLanguage}. JSON: {fact, context, type}.`,
              config: { responseMimeType: 'application/json' }
          });
          const jsonStr = response.text?.replace(/```json\n?|\n?```/g, '') || '{}';
          setCulturalFact(JSON.parse(jsonStr));
      } catch (e) {}
  };

  const startLevelUpChallenge = async () => {
      setShowLevelUpModal(true);
      setChallengeLoading(true);
      setBossBattleData([]);
      setCurrentBattleStage(0);

      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = `Create a 3-stage Boss Battle to test ${userLevel} level in ${selectedLanguage?.name}.
        Stage 1 (vocab): Type 'match' or 'quiz', testing vocabulary.
        Stage 2 (grammar): Type 'assemble' or 'quiz', testing grammar.
        Stage 3 (speak): Type 'listen', phrase to speak.
        
        Return JSON Array of 3 objects: [{ id: 'vocab', type: 'quiz', question: '...', options: [], correctOption: 0 }, { id: 'grammar', type: 'assemble', question: '...', jumbledWords: [], correctSentence: '...' }, { id: 'speak', type: 'listen', question: 'Speak this phrase', targetPhrase: '...' }]`;

        const response = await ai.models.generateContent({
            model: MODEL_FLASH_LITE,
            contents: prompt,
            config: { responseMimeType: 'application/json' }
        });
        const jsonStr = response.text?.replace(/```json\n?|\n?```/g, '') || '[]';
        setBossBattleData(JSON.parse(jsonStr));
      } catch (e) {
          showToast("Failed to load boss battle", 'error');
          setShowLevelUpModal(false);
      } finally {
          setChallengeLoading(false);
      }
  };

  const handleBossStageComplete = () => {
      if (currentBattleStage < 2) {
          setCurrentBattleStage(prev => prev + 1);
          showToast("Stage Cleared! Next Challenge...", 'success');
      } else {
          // Victory
          setShowLevelUpModal(false);
          setIsReadyToLevelUp(false);
          setLevelProgress(0);
          
          let nextLevel: DifficultyLevel = userLevel === 'Beginner' ? 'Intermediate' : 'Advanced';
          setUserLevel(nextLevel);
          setCelebrationLevel(nextLevel);
          setShowCelebration(true);
          
          setQuests(prev => [{
              id: `quest_level_${Date.now()}`,
              task: `Complete 3 Chats in ${nextLevel} mode`,
              type: 'chat',
              target: 3,
              current: 0,
              xpReward: 250,
              completed: false
          }, ...prev]);
          handleReward(300, undefined, 'polyglot'); 
      }
  };
  
  const handleBossInteraction = (isCorrect: boolean) => {
      if (isCorrect) handleBossStageComplete();
      else showToast("Incorrect! Try again.", 'error');
  };

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [appMode, selectedLanguage]);

  const handleLogin = async (newUser: User) => {
    setUser(newUser);
    setSessionStarted(true);
    setSavedAccount(newUser);
    localStorage.setItem('lingonova_user', JSON.stringify(newUser));
    showToast(`Welcome back, ${newUser.name}!`, 'success');

    // Attempt to load user's progress from Firestore
    try {
      const cloudData = await loadUserProgressFromCloud(newUser.id);
      if (cloudData) {
        const enrichedUser: User = {
          ...newUser,
          name: cloudData.name || newUser.name,
          avatar: cloudData.avatar || newUser.avatar,
          bio: cloudData.bio || newUser.bio,
          nativeLanguage: cloudData.nativeLanguage || newUser.nativeLanguage,
          dailyGoalXP: cloudData.dailyGoalXP || newUser.dailyGoalXP,
        };
        setUser(enrichedUser);
        setSavedAccount(enrichedUser);
        localStorage.setItem('lingonova_user', JSON.stringify(enrichedUser));

        if (typeof cloudData.xp === 'number') setXp(cloudData.xp);
        if (typeof cloudData.dailyXP === 'number') setDailyXP(cloudData.dailyXP);
        if (typeof cloudData.streak === 'number') setStreak(cloudData.streak);
        if (typeof cloudData.hearts === 'number') setHearts(cloudData.hearts);
        if (typeof cloudData.gems === 'number') setGems(cloudData.gems);
        if (cloudData.userLevel) setUserLevel(cloudData.userLevel);
        if (typeof cloudData.levelProgress === 'number') setLevelProgress(cloudData.levelProgress);
      }
      loadVocabularyFromCloud(newUser.id).then(v => {
        if (v && v.length > 0) setVocabularyCount(v.length);
      }).catch(() => {});
      loadTranslationsFromCloud(newUser.id).then(t => {
        if (t && t.length > 0) setTranslationsCount(t.length);
      }).catch(() => {});
    } catch (e) {
      console.warn("Cloud load on login error:", e);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (e) {
      console.warn("Firebase logout error:", e);
    }
    setUser(null);
    setSessionStarted(false);
    setSavedAccount(null);
    localStorage.removeItem('lingonova_user');
    setSelectedLanguage(null);
    setAppMode(AppMode.HOME);
    showToast("Signed out successfully", 'info');
  };

  const handleSwitchAccount = () => {
    setUser(null);
    setSessionStarted(false);
    setSelectedLanguage(null);
    setAppMode(AppMode.HOME);
    showToast("Switched to Authentication Screen", 'info');
  };

  const handleClearSavedAccount = async () => {
    try {
      await logoutUser();
    } catch (e) {}
    localStorage.removeItem('lingonova_user');
    setSavedAccount(null);
    setUser(null);
    setSessionStarted(false);
    showToast("Device account cleared", 'info');
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
      setToasts(prev => [...prev, { id, message, type }]);
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  };
  const removeToast = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));

  const handleScroll = () => {
      const top = window.scrollY > 300;
      const bottom = (window.innerHeight + window.scrollY) < document.body.offsetHeight - 100;
      if (top !== showScrollTop) setShowScrollTop(top);
      if (bottom !== showScrollBottom) setShowScrollBottom(bottom);
  };
  useEffect(() => { window.addEventListener('scroll', handleScroll); return () => window.removeEventListener('scroll', handleScroll); }, [showScrollTop, showScrollBottom]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollToBottom = () => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  const scrollToLanguages = () => languagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const handleFactoryReset = () => {
      if (window.confirm("⚠️ FACTORY RESET: This will delete your account, progress, and all data. Are you sure?")) {
          localStorage.removeItem('lingonova_user');
          localStorage.removeItem('mock_db_users');
          
          setUser(null);
          setSelectedLanguage(null);
          setAppMode(AppMode.HOME);
          setXp(0);
          
          showToast("System Resetting...", 'info');
          setTimeout(() => {
              window.location.reload();
          }, 1000);
      }
  };

  const handleReward = (amount: number, type?: 'chat' | 'speak' | 'translate', badgeId?: string) => {
    setXp(p => p + amount);
    setDailyXP(p => Math.min(p + amount, DAILY_GOAL));
    if (type) {
        setQuests(prev => prev.map(q => {
            if (q.type === type && !q.completed) {
                const next = q.current + 1;
                const completed = next >= q.target;
                if (completed) { showToast(`Quest Complete! +${q.xpReward} XP`, 'success'); setXp(x => x + q.xpReward); }
                return { ...q, current: next, completed };
            }
            return q;
        }));
    }
    if (badgeId) {
        setBadges(prev => {
            const b = prev.find(x => x.id === badgeId);
            if (b && !b.unlocked) { showToast(`Badge Unlocked: ${b.name}!`, 'success'); return prev.map(x => x.id === badgeId ? { ...x, unlocked: true } : x); }
            return prev;
        });
    }
    if (amount > 0 && !isReadyToLevelUp && userLevel !== 'Advanced') {
        setLevelProgress(p => {
            const next = p + (amount > 40 ? 10 : 2);
            if (next >= 100) { setIsReadyToLevelUp(true); showToast("Level Up Available!", 'success'); return 100; }
            return next;
        });
    }
  };

  // Global Keyboard Shortcut for Search (Cmd+K or /)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowSearchModal(true);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setShowSearchModal(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleDeductHeart = (): boolean => {
    if (hearts > 1) {
      setHearts(prev => prev - 1);
      return true;
    } else if (hearts === 1) {
      setHearts(0);
      return false;
    }
    return false;
  };

  const handleRefillHearts = (cost: number): boolean => {
    if (gems >= cost) {
      setGems(prev => prev - cost);
      setHearts(5);
      return true;
    }
    return false;
  };

  const handleBuyStreakFreeze = (cost: number): boolean => {
    if (gems >= cost && !hasStreakFreeze) {
      setGems(prev => prev - cost);
      setHasStreakFreeze(true);
      return true;
    }
    return false;
  };

  const handleBuyDoubleXP = (cost: number): boolean => {
    if (gems >= cost && !hasDoubleXP) {
      setGems(prev => prev - cost);
      setHasDoubleXP(true);
      setTimeout(() => {
        setHasDoubleXP(false);
        showToast('2x Double XP has expired', 'info');
      }, 30 * 60 * 1000);
      return true;
    }
    return false;
  };

  const handleRepairStreak = (cost: number): boolean => {
    if (gems >= cost) {
      setGems(prev => prev - cost);
      setStreak(prev => Math.max(prev + 3, 4));
      return true;
    }
    return false;
  };

  const handleCompleteQuiz = (xpEarned: number, gemsEarned: number, result: QuizResult) => {
    setXp(prev => prev + xpEarned);
    setDailyXP(prev => Math.min(prev + xpEarned, DAILY_GOAL));
    setGems(prev => prev + gemsEarned);
    if (result.accuracy >= 80) {
      handleReward(50, undefined, 'linguist');
    }
  };

  const handleAddRewards = (xpEarned: number, gemsEarned: number) => {
    setXp(prev => prev + xpEarned);
    setDailyXP(prev => Math.min(prev + xpEarned, DAILY_GOAL));
    setGems(prev => prev + gemsEarned);
  };

  const handleDonateSuccess = async (record: DonationRecord) => {
      setShowDonationModal(false);
      setDonationHistory(prev => [record, ...prev]);
      if (user) {
        try {
          await saveDonationToCloud(user.id, record);
        } catch (e) {
          console.warn("Donation cloud save error:", e);
        }
      }
      handleReward(record.amount * 2); // XP reward for donation
      showToast("Donation successful! Saved to your cloud account. Thank you.", 'success');
  };

  const handleCategorySearch = (categoryId: string, term: string) => setCategorySearchTerms(p => ({ ...p, [categoryId]: term }));

  // Lesson Handlers
  const handleLessonComplete = (xp: number, heartsLost: number) => {
      handleReward(xp);
      setGems(prev => prev + 50); // Bonus gems
      setIsLessonActive(false);
      showToast(`Lesson Complete! +${xp} XP`, 'success');
  };

  const handleLoseHeart = () => {
      setHearts(prev => {
          if (prev <= 1) {
              showToast("Careful! Low hearts.", 'error');
              return 0;
          }
          return prev - 1;
      });
  };

  if (!user || !sessionStarted) {
    return (
      <AuthScreen 
        onLogin={handleLogin} 
        savedUser={savedAccount} 
        onClearSavedUser={handleClearSavedAccount} 
      />
    );
  }
  
  // Render Donation Dashboard
  const renderDonationDashboard = () => (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 relative z-10 animate-in fade-in duration-300">
          <div className="flex items-center gap-4 mb-2">
            <button onClick={() => setAppMode(AppMode.HOME)} className="p-2.5 bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors border border-slate-800 text-slate-300 hover:text-white">
                <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-3xl font-bold text-white font-display">Donation Hub</h2>
              <p className="text-xs text-slate-400 mt-0.5">Empower accessible language learning worldwide</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Total Donated</h3>
                <p className="text-3xl font-bold text-white font-mono">₹{donationHistory.reduce((acc, curr) => acc + (curr.currency === 'INR' ? curr.amount : curr.amount * 84), 0).toLocaleString()}</p>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Community Impact</h3>
                <p className="text-3xl font-bold text-emerald-400 font-mono">{donationHistory.length} <span className="text-sm text-slate-400 font-normal">Contributions</span></p>
            </div>
            <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-6 cursor-pointer hover:bg-slate-850 transition-all flex flex-col justify-between group shadow-sm" onClick={() => setShowDonationModal(true)}>
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-105 transition-transform">
                    <Heart className="w-5 h-5 fill-current" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Make a Donation</h3>
                  <p className="text-slate-400 text-xs mt-1">Support open language education & server costs</p>
                </div>
                <span className="text-xs font-semibold text-emerald-400 mt-4 flex items-center gap-1.5">Contribute now &rarr;</span>
            </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-bold text-white mb-5 font-display">Recent Contributions</h3>
            {donationHistory.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-sm">No donations yet. Be the first to support our mission!</div>
            ) : (
                <div className="space-y-3">
                    {donationHistory.map((record, idx) => (
                        <div key={`${record.id}_${idx}`} className="flex items-center justify-between p-4 bg-slate-950/60 rounded-xl border border-slate-800/80">
                            <div className="flex items-center gap-3.5">
                                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400"><CheckCircle className="w-4 h-4" /></div>
                                <div>
                                    <p className="font-semibold text-sm text-white">{record.method.toUpperCase()} Payment</p>
                                    <p className="text-xs text-slate-500">{record.date.toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-sm text-white font-mono">{record.currency === 'INR' ? '₹' : '$'}{record.amount}</p>
                                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Success</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>
  );

  const renderAnalytics = () => (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 relative z-10 animate-in fade-in duration-300">
        <div className="flex items-center gap-4 mb-2">
            <button onClick={() => setAppMode(AppMode.HOME)} className="p-2.5 bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors border border-slate-800 text-slate-300 hover:text-white">
                <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-3xl font-bold text-white font-display">Progress Center</h2>
              <p className="text-xs text-slate-400 mt-0.5">Track your mastery milestones, daily quests, and global tier</p>
            </div>
        </div>
        
        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2.5"><Target className="w-5 h-5 text-emerald-400" /> Daily XP Goal</h3>
                  <span className="text-xs font-bold text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{Math.round((dailyXP / DAILY_GOAL) * 100)}%</span>
                </div>
                <div className="flex justify-between text-xs mb-2 font-medium text-slate-400">
                    <span className="font-mono">{dailyXP} / {DAILY_GOAL} XP</span>
                    <span>{DAILY_GOAL - dailyXP > 0 ? `${DAILY_GOAL - dailyXP} XP remaining` : 'Goal Reached!'}</span>
                </div>
                <div className="h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                    <div className="h-full bg-emerald-500 transition-all duration-700" style={{ width: `${Math.min((dailyXP / DAILY_GOAL) * 100, 100)}%` }}></div>
                </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2.5"><Calendar className="w-5 h-5 text-orange-400" /> 7-Day Streak Tracker</h3>
                  <span className="text-xs font-bold text-orange-400 font-mono bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">{streak} Days Active</span>
                </div>
                <div className="grid grid-cols-7 gap-2 pt-1">
                    {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i) => (
                        <div key={i} className="flex flex-col items-center gap-1.5">
                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center border font-bold text-xs transition-all ${i < streak ? 'bg-orange-500/20 text-orange-400 border-orange-500/40' : 'bg-slate-950/60 text-slate-500 border-slate-800/80'}`}>
                                {i < streak ? <Flame className="w-4 h-4 fill-current" /> : d.charAt(0)}
                            </div>
                            <span className="text-[10px] text-slate-500 font-medium">{d}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Daily Quests */}
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2.5 font-display"><Sword className="w-5 h-5 text-indigo-400" /> {t.app.dailyQuests}</h3>
                  <span className="text-xs text-slate-400 font-medium">Refreshes every 24 hours</span>
                </div>
                <div className="space-y-3">
                    {quests.map((quest, qIdx) => (
                        <div key={`${quest.id}_${qIdx}`} className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 flex items-center gap-4 group hover:border-slate-700 transition-all">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${quest.completed ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                                {quest.type === 'chat' ? <MessageCircle className="w-5 h-5" /> : quest.type === 'speak' ? <Mic className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1.5 gap-2">
                                    <span className={`font-semibold text-sm truncate ${quest.completed ? 'text-slate-400 line-through' : 'text-slate-100'}`}>{quest.task}</span>
                                    <span className="text-xs font-bold font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 shrink-0">+{quest.xpReward} XP</span>
                                </div>
                                <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                                    <div className={`h-full transition-all duration-700 ${quest.completed ? 'bg-emerald-500' : 'bg-indigo-500'}`} style={{ width: `${Math.min((quest.current / quest.target) * 100, 100)}%` }}></div>
                                </div>
                            </div>
                            {quest.completed && <div className="w-7 h-7 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center shrink-0"><Check className="w-4 h-4 stroke-[3]" /></div>}
                        </div>
                    ))}
                </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2.5 font-display"><Crown className="w-5 h-5 text-amber-400" /> Leaderboard</h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Synced</span>
                </div>
                <div className="space-y-2.5">
                    {(cloudLeaderboard.length > 0 ? cloudLeaderboard : LEADERBOARD_DATA).map((entry, index) => {
                        const isYou = entry.isCurrentUser || (user && entry.id === user.id);
                        return (
                        <div key={`${entry.id || 'lb'}_${index}`} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${isYou ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-slate-950/40 border-slate-800/60 hover:bg-slate-850'}`}>
                            <div className={`w-6 text-center font-bold text-xs font-mono ${index === 0 ? 'text-amber-400' : index === 1 ? 'text-slate-300' : index === 2 ? 'text-amber-600' : 'text-slate-500'}`}>
                                {index + 1}
                            </div>
                            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-xs font-bold text-slate-300 border border-slate-700">
                                {entry.avatar || '🌍'}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className={`text-xs font-semibold truncate ${isYou ? 'text-emerald-300' : 'text-slate-200'}`}>{entry.name} {isYou && '(You)'}</p>
                                <p className="text-[11px] text-slate-500 font-mono">{(isYou ? xp : entry.xp).toLocaleString()} XP</p>
                            </div>
                            {index === 0 && <Crown className="w-4 h-4 text-amber-400 shrink-0" />}
                        </div>
                    );})}
                </div>
            </div>
        </div>

        {/* Achievements / Badges */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
             <div className="flex items-center justify-between mb-5">
               <h3 className="text-lg font-bold text-white flex items-center gap-2.5 font-display"><Award className="w-5 h-5 text-indigo-400" /> Linguistic Achievements</h3>
               <span className="text-xs text-slate-400 font-medium">{badges.filter(b => b.unlocked).length} of {badges.length} Unlocked</span>
             </div>
             <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {badges.map((badge, bIdx) => (
                    <div key={`${badge.id}_${bIdx}`} className={`p-4 rounded-xl border flex flex-col items-center text-center gap-2.5 transition-all ${badge.unlocked ? 'bg-slate-950/80 border-slate-700/80 hover:border-slate-600' : 'bg-slate-950/30 border-slate-800/40 opacity-40'}`}>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${badge.unlocked ? 'bg-slate-850 border border-slate-700 text-amber-400' : 'bg-slate-900 text-slate-600 border border-slate-800'}`}>
                            <badge.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="font-semibold text-xs text-white line-clamp-1">{badge.name}</p>
                            <p className="text-[10px] text-slate-400 mt-1 leading-snug line-clamp-2">{badge.description}</p>
                        </div>
                        {badge.unlocked && <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] font-bold rounded border border-emerald-500/20 uppercase tracking-wider">Unlocked</span>}
                    </div>
                ))}
             </div>
        </div>
    </div>
  );

  const renderLandingPage = () => {
     const LANGUAGE_SECTIONS = [
        { id: 'indian', title: t.app.indianLanguages, data: INDIAN_LANGUAGES, icon: '🇮🇳' },
        { id: 'asian', title: t.app.asianLanguages, data: ASIAN_LANGUAGES, icon: '🌏' },
        { id: 'european', title: t.app.europeanLanguages, data: EUROPEAN_LANGUAGES, icon: '🌍' },
        { id: 'mideast', title: t.app.middleEasternLanguages, data: MIDDLE_EASTERN_LANGUAGES, icon: '🕌' },
        { id: 'african', title: t.app.africanLanguages, data: AFRICAN_LANGUAGES, icon: '🦁' },
        { id: 'americas', title: t.app.americasLanguages, data: AMERICAS_LANGUAGES, icon: '🌎' },
        { id: 'oceanian', title: t.app.oceanianLanguages, data: OCEANIAN_LANGUAGES, icon: '🌊' },
    ];
    
    const sectionsToRender = categoryFilter === 'all' ? LANGUAGE_SECTIONS : LANGUAGE_SECTIONS.filter(s => s.id === categoryFilter);

    return (
        <div className="max-w-7xl mx-auto relative z-10 animate-in fade-in duration-500 pb-20">
             <div className="text-center pt-16 md:pt-24 pb-12 px-4 space-y-6 relative">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>AI Language Studio • 60+ Living Tongues</span>
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.08] max-w-4xl mx-auto font-display">
                    Master any language with <span className="text-emerald-400">voice AI</span> and real-world fluency.
                </h1>

                <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal">
                    Interactive speech coaching, live conversations, grammar sprints, and deep cultural immersion across global and regional tongues.
                </p>

                {/* Primary Search Container */}
                <div className="max-w-2xl mx-auto px-4 pt-2">
                    <div 
                        onClick={() => setShowSearchModal(true)}
                        className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 cursor-pointer transition-all group shadow-sm"
                    >
                        <Search className="w-5 h-5 text-slate-400 group-hover:text-emerald-400 transition-colors shrink-0" />
                        <span className="text-slate-400 text-sm font-medium flex-1 text-left">
                            Search 60+ languages (e.g. Hindi, हिन्दी, Spanish, 日本語, Arabic)...
                        </span>
                        <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-[11px] font-mono text-slate-400">
                            <span>⌘K</span> / <span>/</span>
                        </div>
                    </div>

                    {/* Trending Quick Search Chips */}
                    <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3 text-xs text-slate-400">
                        <span className="text-slate-500 font-semibold uppercase tracking-wider text-[11px] mr-1">Trending:</span>
                        {['Hindi', 'Spanish', 'Japanese', 'French', 'Sanskrit', 'Arabic', 'German'].map((name) => (
                            <button
                                key={name}
                                onClick={() => {
                                    const found = ALL_LANGUAGES.find(l => l.name.toLowerCase() === name.toLowerCase());
                                    if (found) setSelectedLanguage(found);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 hover:text-white transition-colors border border-slate-800 text-slate-300 font-medium text-xs"
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-3 pt-4">
                    <button onClick={scrollToLanguages} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-bold text-sm hover:scale-[1.01] transition-all flex items-center gap-2 shadow-sm">
                        <span>Browse 60+ Languages</span> <ChevronDown className="w-4 h-4" />
                    </button>
                    <button onClick={() => setAppMode(AppMode.QUIZ_ARENA)} className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-sm border border-slate-800 transition-all flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-amber-400" />
                        <span>Quiz Arena</span>
                    </button>
                    <button onClick={() => setAppMode(AppMode.CHALLENGES)} className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-sm border border-slate-800 transition-all flex items-center gap-2">
                        <Zap className="w-4 h-4 text-orange-400" />
                        <span>Daily Quests</span>
                    </button>
                    <button onClick={() => setShowMobileModal(true)} className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-emerald-400 rounded-xl font-semibold text-sm border border-emerald-500/30 transition-all flex items-center gap-2">
                        <Smartphone className="w-4 h-4" />
                        <span>Android App (APK)</span>
                    </button>
                </div>

                {/* 4 Feature Highlights Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto pt-8 px-4 text-left">
                    <div 
                        onClick={() => setAppMode(AppMode.QUIZ_ARENA)}
                        className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 transition-all cursor-pointer group shadow-sm"
                    >
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-105 transition-transform">
                            <Trophy className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-bold text-white mb-1 group-hover:text-amber-300 transition-colors font-display">Quiz Arena</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">Vocab blitz, audio ear training, and custom AI scenario quizzes across 60+ tongues.</p>
                    </div>

                    <div 
                        onClick={() => setAppMode(AppMode.CHALLENGES)}
                        className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 transition-all cursor-pointer group shadow-sm"
                    >
                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-3 group-hover:scale-105 transition-transform">
                            <Zap className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-bold text-white mb-1 group-hover:text-orange-300 transition-colors font-display">60s Word Sprint</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">Fast-paced time attack challenge. Chain correct answers to unlock 4x multipliers.</p>
                    </div>

                    <div 
                        onClick={() => setAppMode(AppMode.CHALLENGES)}
                        className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 transition-all cursor-pointer group shadow-sm"
                    >
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-105 transition-transform">
                            <Flame className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors font-display">Boss Battles</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">Conquer grammatical monsters like The Syntax Sphinx to earn massive XP loot.</p>
                    </div>

                    <div 
                        onClick={() => setShowRewardsShopModal(true)}
                        className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 transition-all cursor-pointer group shadow-sm"
                    >
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-105 transition-transform">
                            <Gem className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors font-display">Rewards Shop</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">Spend earned gems to refill hearts, equip streak freezes, and activate double XP.</p>
                    </div>
                </div>

                <div className="max-w-2xl mx-auto pt-10">
                    <QuickTranslator uiLanguage={uiLanguage} onReward={() => handleReward(5, 'translate', 'speedy')} onShowToast={showToast} userId={user?.id} />
                </div>
             </div>
             
             <div ref={languagesRef} className="max-w-7xl mx-auto px-6 mb-8 text-center pt-14 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 font-display">Choose Your <span className="text-emerald-400">Language</span></h2>
                <p className="text-sm text-slate-400 mb-6 max-w-md mx-auto">Select a tongue to begin personalized voice lessons and interactive roleplays.</p>
                <div className="inline-flex p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto max-w-full gap-1">
                    <button onClick={() => setCategoryFilter('all')} className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${categoryFilter === 'all' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}>All Regions</button>
                    {LANGUAGE_SECTIONS.map(s => (
                        <button key={s.id} onClick={() => setCategoryFilter(s.id)} className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${categoryFilter === s.id ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}>{s.title}</button>
                    ))}
                </div>
             </div>
             
             <div className="space-y-16 max-w-7xl mx-auto px-6 mt-8">
                {sectionsToRender.map((section) => {
                     const localSearch = categorySearchTerms[section.id] || '';
                     const filtered = section.data.filter(l => (l.name.toLowerCase().includes(searchTerm.toLowerCase()) || l.nativeName.toLowerCase().includes(searchTerm.toLowerCase())) && (l.name.toLowerCase().includes(localSearch.toLowerCase()) || l.nativeName.toLowerCase().includes(localSearch.toLowerCase())));
                    if (filtered.length === 0 && !localSearch) return null;
                    return (
                        <div key={section.id} className="animate-in fade-in duration-300">
                             <div className="flex flex-wrap items-center gap-4 mb-6">
                                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3 font-display">{section.icon} {section.title}</h3>
                                <div className="h-px flex-1 bg-slate-800"></div>
                                <div className="relative group">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                                    <input type="text" value={localSearch} onChange={(e) => handleCategorySearch(section.id, e.target.value)} placeholder="Filter..." className="pl-9 pr-3.5 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg focus:border-slate-700 w-32 focus:w-48 transition-all outline-none text-slate-200 placeholder:text-slate-500" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                                {filtered.map(lang => (
                                    <button key={lang.code} onClick={() => setSelectedLanguage(lang)} className="group bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 p-5 rounded-2xl transition-all flex flex-col items-center gap-3 text-center shadow-sm">
                                        <div className="text-4xl filter drop-shadow group-hover:scale-105 transition-transform">{lang.flag}</div>
                                        <div className="flex flex-col gap-0.5">
                                            <span className="font-semibold text-white text-sm group-hover:text-emerald-400 transition-colors font-display">{lang.name}</span>
                                            <span className="text-xs text-slate-400 font-medium">{lang.nativeName}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )
                })}
             </div>
        </div>
    );
  };

  const renderDashboard = () => (
     <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 space-y-6 relative z-10 animate-in fade-in duration-300">
        <header className="flex flex-col md:flex-row items-center justify-between mb-6 bg-slate-900 border border-slate-800 p-4 md:p-5 rounded-2xl shadow-sm gap-4">
             <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
                <div className="flex items-center gap-3 md:gap-4">
                    <button onClick={() => { setSelectedLanguage(null); setAppMode(AppMode.HOME); setIsLessonActive(false); }} className="p-2.5 rounded-xl bg-slate-850 border border-slate-700 text-slate-400 hover:text-white transition-all"><ArrowLeft className="w-5 h-5" /></button>
                    <div className="w-12 h-12 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-3xl shadow-sm">{selectedLanguage!.flag}</div>
                    <div>
                      <h2 className="text-2xl font-bold text-white font-display tracking-tight">{selectedLanguage!.name}</h2>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-slate-400 font-medium text-xs flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-emerald-400" /> {t.app.learning}</span>
                      </div>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                <div className="hidden md:flex items-center gap-4 bg-slate-950/60 px-5 py-2.5 rounded-xl border border-slate-800 shadow-inner w-full md:w-auto justify-around md:justify-start">
                    <div className="flex items-center gap-1.5 text-rose-400 font-bold font-mono text-xs" title="Hearts"><Heart className="w-4 h-4 fill-current" /><span>{hearts}</span></div>
                    <div className="w-px h-4 bg-slate-800"></div>
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold font-mono text-xs" title="Gems"><Gem className="w-4 h-4 fill-current" /><span>{gems}</span></div>
                    <div className="w-px h-4 bg-slate-800"></div>
                    <div className="flex items-center gap-1.5 text-orange-400 font-bold font-mono text-xs" title="Streak"><Flame className="w-4 h-4 fill-current" /><span>{streak}</span></div>
                </div>
            </div>
        </header>
        
        {isLessonActive && (
            <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col animate-in slide-in-from-bottom-6 duration-300">
                <LessonRunner 
                    language={selectedLanguage!} 
                    uiLanguage={uiLanguage} 
                    userLevel={userLevel} 
                    hearts={hearts}
                    onComplete={handleLessonComplete} 
                    onExit={() => setIsLessonActive(false)}
                    onLoseHeart={handleLoseHeart}
                />
            </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 h-[600px] lg:h-[calc(100vh-8rem)] lg:sticky lg:top-24 min-h-[500px]">
                <ChatTutor language={selectedLanguage!} uiLanguage={uiLanguage} onReward={() => handleReward(10, 'chat', 'chatterbox')} userLevel={userLevel} onShowToast={showToast} />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="h-[380px]">
                    <QuickTranslator targetLanguage={selectedLanguage!} uiLanguage={uiLanguage} onReward={() => handleReward(5, 'translate', 'speedy')} onShowToast={showToast} userId={user?.id} />
                </div>
                
                {/* Gamified Start Card */}
                <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-sm relative overflow-hidden group hover:border-emerald-500/50 transition-all cursor-pointer" onClick={() => setIsLessonActive(true)}>
                    <div className="relative z-10 flex flex-col items-start gap-3">
                        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
                            <Target className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white font-display">Daily Lesson</h3>
                            <p className="text-emerald-400 font-semibold text-xs mt-0.5">Start your {userLevel} Path</p>
                        </div>
                        <button className="mt-2 w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2">Start Path <span className="bg-slate-950/20 px-1.5 py-0.5 rounded text-[10px]">+50 XP</span></button>
                    </div>
                </div>

                {/* SRS Flashcards Review Quick Card */}
                <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-6 shadow-sm relative overflow-hidden group hover:border-cyan-500/50 transition-all cursor-pointer" onClick={() => setShowFlashcardsModal(true)}>
                    <div className="relative z-10 flex flex-col items-start gap-3">
                        <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
                            <Brain className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white font-display">SRS Flashcards</h3>
                            <p className="text-cyan-400 font-semibold text-xs mt-0.5">Review {selectedLanguage?.name} Deck ({savedVocabulary.length > 0 ? savedVocabulary.length : '5+'} cards)</p>
                        </div>
                        <button className="mt-2 w-full py-3 bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2">Practice Flashcards <span className="bg-slate-950/20 px-1.5 py-0.5 rounded text-[10px]">+35 XP</span></button>
                    </div>
                </div>

                {culturalFact && (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm relative group">
                        <div className="flex justify-between items-start mb-3">
                             <h3 className="text-base font-bold text-white font-display flex items-center gap-2"><Sparkles className="w-4 h-4 text-amber-400" /> Cultural Insight</h3>
                             <button onClick={() => playTTS(culturalFact.fact, 'cultural_fact')} className="p-2 bg-slate-800 text-slate-300 hover:text-white rounded-lg transition-colors">{playingAudioId === 'cultural_fact' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Volume2 className="w-4 h-4" />}</button>
                        </div>
                        <p className="text-slate-300 text-sm font-normal leading-relaxed">"{culturalFact.fact}"</p>
                    </div>
                )}

                <div className="h-[460px]">
                    <StoryAdventure language={selectedLanguage!} uiLanguage={uiLanguage} userLevel={userLevel} onReward={() => handleReward(25, 'chat')} onShowToast={showToast} />
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div><h3 className="text-base font-bold text-white flex items-center gap-2 font-display"><Sword className="w-4 h-4 text-emerald-400" /> Learning Path</h3><p className="text-xs text-slate-400 font-medium mt-0.5">{userLevel} Level</p></div>
                        <div className="bg-emerald-500/10 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded border border-emerald-500/20">{levelProgress}%</div>
                    </div>
                    <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 mb-4 shadow-inner"><div className={`h-full transition-all duration-700 ${isReadyToLevelUp ? 'bg-amber-400' : 'bg-emerald-500'}`} style={{ width: `${levelProgress}%` }}></div></div>
                    {isReadyToLevelUp && <button onClick={startLevelUpChallenge} className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm">Start Level Up Challenge</button>}
                </div>
                <div className="h-[280px]"><LiveTutor language={selectedLanguage!} uiLanguage={uiLanguage} onReward={() => handleReward(100, 'speak')} isEmbedded={true} /></div>
                <div className="h-[560px]"><PronunciationCoach language={selectedLanguage!} uiLanguage={uiLanguage} onReward={(score) => handleReward(score > 80 ? 50 : 20, 'speak', score > 90 ? 'pronunciation_master' : undefined)} userLevel={userLevel} onShowToast={showToast} /></div>
            </div>
        </div>
     </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans relative overflow-x-hidden">
        <div className="fixed top-20 right-5 z-[110] flex flex-col gap-2 pointer-events-none">
            {toasts.map((toast, tIdx) => (
                <div key={`${toast.id}_${tIdx}`} className={`pointer-events-auto flex items-center gap-2.5 p-3 rounded-xl shadow-lg border animate-in slide-in-from-right-4 fade-in duration-200 max-w-sm backdrop-blur-md ${toast.type === 'success' ? 'bg-slate-900 border-emerald-500/40 text-emerald-300' : toast.type === 'error' ? 'bg-slate-900 border-rose-500/40 text-rose-300' : 'bg-slate-900 border-slate-700 text-slate-200'}`}>
                    <p className="text-xs font-semibold leading-tight">{toast.message}</p>
                    <button onClick={() => removeToast(toast.id)} className="text-slate-400 hover:text-white p-0.5"><X className="w-3.5 h-3.5" /></button>
                </div>
            ))}
        </div>
        
        {/* Modals */}
        {showCelebration && (
             <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="relative w-full max-w-sm bg-slate-900 rounded-2xl p-8 text-center border border-slate-800 shadow-xl animate-in zoom-in-95 duration-200">
                    <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto mb-4">
                        <Trophy className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-1 font-display">Level Up!</h2>
                    <p className="text-sm text-slate-400 mb-6">You have ascended to <span className="text-emerald-400 font-semibold">{celebrationLevel}</span></p>
                    <button onClick={() => setShowCelebration(false)} className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold uppercase tracking-wider rounded-xl text-xs transition-colors shadow-sm">Claim Rewards</button>
                </div>
             </div>
        )}

        {showLevelUpModal && (
            <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="w-full max-w-md rounded-2xl shadow-xl p-6 text-center relative bg-slate-900 border border-slate-800">
                    <button onClick={() => setShowLevelUpModal(false)} className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
                    <h3 className="text-xl font-bold text-white mb-1 font-display">Boss Battle</h3>
                    <p className="text-xs text-slate-400 mb-6 font-semibold uppercase tracking-wider">Stage {currentBattleStage + 1} of 3</p>
                    
                    {challengeLoading ? <div className="py-8"><Loader2 className="w-8 h-8 text-amber-400 animate-spin mx-auto mb-3" /><p className="text-amber-400 font-semibold text-xs">Summoning Challenge...</p></div> : bossBattleData.length > 0 ? (
                        <div className="text-left space-y-4">
                            {(() => {
                                const stage = bossBattleData[currentBattleStage];
                                if (!stage) return <p>Loading...</p>;
                                
                                return (
                                    <div className="animate-in slide-in-from-right-4 duration-300">
                                        <p className="text-sm sm:text-base font-semibold text-white mb-4 leading-relaxed">{stage.question}</p>
                                        
                                        {stage.type === 'quiz' && stage.options && (
                                             <div className="grid gap-2">
                                                 {stage.options.map((option, idx) => (
                                                     <button 
                                                        key={idx} 
                                                        onClick={() => handleBossInteraction(idx === stage.correctOption)} 
                                                        className="p-3.5 rounded-xl bg-slate-850 hover:bg-slate-800 font-medium text-slate-200 border border-slate-750 hover:border-slate-700 transition-all text-left text-xs sm:text-sm group flex items-center gap-2"
                                                     >
                                                        <span className="w-5 text-slate-400 font-mono text-xs">{idx + 1}.</span> {option}
                                                     </button>
                                                 ))}
                                             </div>
                                        )}
                                        
                                        {stage.type === 'assemble' && (
                                            <div className="space-y-4">
                                                <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Assemble: "{stage.correctSentence}"</p>
                                                <div className="flex flex-wrap gap-1.5 justify-center">
                                                    {stage.jumbledWords?.map((w, i) => (
                                                        <span key={i} className="px-3 py-1.5 bg-slate-800 rounded-lg text-xs font-semibold text-slate-200 border border-slate-700">{w}</span>
                                                    ))}
                                                </div>
                                                <button onClick={() => handleBossInteraction(true)} className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 rounded-xl font-bold text-xs text-slate-950 uppercase tracking-wider transition-colors">Simulate Correct Assembly</button>
                                            </div>
                                        )}

                                        {stage.type === 'listen' && (
                                             <div className="text-center py-4">
                                                 <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-rose-500/20 text-rose-400">
                                                     <Mic className="w-7 h-7" />
                                                 </div>
                                                 <button onClick={() => handleBossInteraction(true)} className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold uppercase tracking-wider rounded-xl text-xs transition-transform">Simulate Speaking</button>
                                             </div>
                                        )}
                                    </div>
                                );
                            })()}
                        </div>
                    ) : <p className="text-rose-400 font-semibold text-xs">Failed to load challenge.</p>}
                </div>
            </div>
        )}

        {sidebarOpen && (
            <div className="fixed inset-0 z-[60] bg-slate-950/95 backdrop-blur-xl md:hidden flex flex-col pt-20 px-4 gap-2.5 animate-in slide-in-from-top-6 duration-200 overflow-y-auto">
                 <button onClick={() => { setAppMode(AppMode.PROFILE); setSidebarOpen(false); }} className="text-sm font-semibold text-white flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800 hover:bg-slate-850 transition-colors">
                     <UserIcon className="w-4 h-4 text-emerald-400" /> My Profile & Badges
                 </button>
                 <button onClick={() => { setShowSearchModal(true); setSidebarOpen(false); }} className="text-sm font-semibold text-slate-200 flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800">
                     <Search className="w-4 h-4 text-emerald-400" /> Search 60+ Languages
                 </button>
                 <button onClick={() => { setAppMode(AppMode.QUIZ_ARENA); setSidebarOpen(false); }} className="text-sm font-semibold text-white flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800 hover:bg-slate-850 transition-colors">
                     <Trophy className="w-4 h-4 text-amber-400" /> Quiz Arena
                 </button>
                 <button onClick={() => { setAppMode(AppMode.CHALLENGES); setSidebarOpen(false); }} className="text-sm font-semibold text-white flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800 hover:bg-slate-850 transition-colors">
                     <Zap className="w-4 h-4 text-orange-400" /> Daily Quests & Sprints
                 </button>
                 <button onClick={() => { setShowRewardsShopModal(true); setSidebarOpen(false); }} className="text-sm font-semibold text-white flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800 hover:bg-slate-850 transition-colors">
                     <Gem className="w-4 h-4 text-emerald-400" /> Rewards Shop
                 </button>
                 <button onClick={() => { setAppMode(AppMode.ANALYTICS); setSidebarOpen(false); }} className="text-sm font-semibold text-white flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800 hover:bg-slate-850 transition-colors">
                     <LayoutDashboard className="w-4 h-4 text-slate-400" /> {t.app.dashboard}
                 </button>
                 <button onClick={() => { setAppMode(AppMode.DONATION_DASHBOARD); setSidebarOpen(false); }} className="text-sm font-semibold text-white flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800 hover:bg-slate-850 transition-colors">
                     <Heart className="w-4 h-4 text-rose-400" /> Donations
                 </button>
                 <button onClick={() => { setShowMobileModal(true); setSidebarOpen(false); }} className="text-sm font-semibold text-emerald-300 flex items-center gap-3 p-3.5 bg-emerald-950/30 rounded-xl border border-emerald-500/20 hover:bg-emerald-950/50 transition-colors">
                     <Smartphone className="w-4 h-4 text-emerald-400" /> Android App (APK & WebAPK)
                 </button>
                 <button onClick={() => { handleSwitchAccount(); setSidebarOpen(false); }} className="text-sm font-semibold text-slate-300 flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800 hover:bg-slate-850 transition-colors mt-auto">
                     <Shield className="w-4 h-4 text-emerald-400" /> Switch / Lock Account
                 </button>
                 <button onClick={() => { handleLogout(); setSidebarOpen(false); }} className="text-sm font-semibold text-slate-400 flex items-center gap-3 p-3.5 bg-slate-900 rounded-xl border border-slate-800 hover:bg-slate-850 transition-colors mb-8">
                     <LogOut className="w-4 h-4" /> Log Out
                 </button>
            </div>
        )}

        <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md px-4 sm:px-6 py-3 border-b border-slate-800">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
                <div onClick={() => { setAppMode(AppMode.HOME); setSelectedLanguage(null); setIsLessonActive(false); }} className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 transition-opacity shrink-0">
                    <div className="w-8 h-8 bg-emerald-500 text-slate-950 rounded-lg flex items-center justify-center font-bold shadow-sm"><Zap className="w-4 h-4 fill-current" /></div>
                    <span className="text-lg font-bold text-white tracking-tight hidden sm:block font-display">LEARN <span className="text-emerald-400">THE TONGUE</span></span>
                </div>

                {/* Primary Nav Links */}
                <div className="hidden md:flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-slate-800 shadow-sm">
                    <button 
                        onClick={() => { setAppMode(AppMode.HOME); setSelectedLanguage(null); setIsLessonActive(false); }} 
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-semibold ${appMode === AppMode.HOME && !selectedLanguage ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Compass className="w-3.5 h-3.5" /> Explore
                    </button>
                    <button 
                        onClick={() => setAppMode(AppMode.QUIZ_ARENA)} 
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-semibold ${appMode === AppMode.QUIZ_ARENA ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Trophy className="w-3.5 h-3.5 text-amber-400" /> Quizzes
                    </button>
                    <button 
                        onClick={() => setAppMode(AppMode.CHALLENGES)} 
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-semibold ${appMode === AppMode.CHALLENGES ? 'bg-orange-500/10 text-orange-300 border border-orange-500/20' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Zap className="w-3.5 h-3.5 text-orange-400" /> Challenges
                    </button>
                    <button 
                        onClick={() => setAppMode(AppMode.ANALYTICS)} 
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-semibold ${appMode === AppMode.ANALYTICS ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                        <LayoutDashboard className="w-3.5 h-3.5 text-slate-400" /> {t.app.dashboard}
                    </button>
                    <button 
                        onClick={() => setShowDonationModal(true)} 
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-semibold text-slate-400 hover:text-white"
                    >
                        <Heart className="w-3.5 h-3.5 text-rose-400" /> {t.app.donate}
                    </button>
                    <button 
                        onClick={() => setAppMode(AppMode.PROFILE)} 
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-semibold ${appMode === AppMode.PROFILE ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                        <UserIcon className="w-3.5 h-3.5 text-emerald-400" /> Profile
                    </button>
                    <PWAInstallButton onOpenModal={() => setShowMobileModal(true)} />
                </div>

                {/* Persistent Gamification Stats Bar */}
                <GamificationBar
                    streak={streak}
                    hearts={hearts}
                    gems={gems}
                    xp={xp}
                    onOpenShop={() => setShowRewardsShopModal(true)}
                    onOpenSearch={() => setShowSearchModal(true)}
                    onOpenLeaderboard={() => setAppMode(AppMode.ANALYTICS)}
                />

                <div className="flex items-center gap-2">
                    <div className="relative group">
                        <button className="p-2 rounded-xl bg-slate-850 border border-slate-700/80 flex items-center gap-1.5 hover:bg-slate-800 transition-colors">
                            <Globe className="w-3.5 h-3.5 text-slate-400" />
                            <span className="text-[11px] font-bold uppercase text-slate-300">{uiLanguage}</span>
                            <ChevronDown className="w-3 h-3 text-slate-500" />
                        </button>
                        <div className="absolute top-full right-0 mt-1.5 w-32 bg-slate-900 rounded-xl border border-slate-800 shadow-xl overflow-hidden hidden group-hover:block p-1">
                            {UI_LANGUAGES.map(lang => (
                                <button key={lang} onClick={() => setUiLanguage(lang)} className="w-full text-left px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors flex items-center justify-between hover:bg-slate-800 text-slate-300 hover:text-white">
                                    {lang.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="relative group pl-2 border-l border-slate-800">
                        <button 
                            onClick={() => setAppMode(AppMode.PROFILE)}
                            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
                            title="Go to My Profile"
                        >
                            <div className="w-8 h-8 rounded-xl bg-slate-850 border border-slate-700 flex items-center justify-center text-xs font-bold text-white uppercase shadow-sm overflow-hidden">
                                {user.avatar && (user.avatar.startsWith('http') || user.avatar.startsWith('data:')) ? (
                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                ) : (
                                    <span>{user.avatar || user.name.substring(0, 2)}</span>
                                )}
                            </div>
                        </button>
                        <div className="absolute top-full right-0 mt-2 w-56 bg-slate-900 rounded-xl border border-slate-800 shadow-xl overflow-hidden hidden group-hover:block p-1.5 z-50">
                            <div className="p-3 border-b border-slate-800 mb-1">
                                <p className="text-white font-bold text-sm">{user.name}</p>
                                <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                            </div>
                            <button onClick={() => setAppMode(AppMode.PROFILE)} className="w-full text-left px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-slate-800 rounded-lg flex items-center gap-2.5">
                                <UserIcon className="w-3.5 h-3.5 text-emerald-400" /> My Profile & Badges
                            </button>
                            <button onClick={() => setAppMode(AppMode.QUIZ_ARENA)} className="w-full text-left px-3 py-2 text-xs font-semibold text-amber-400 hover:bg-slate-800 rounded-lg flex items-center gap-2.5">
                                <Trophy className="w-3.5 h-3.5" /> Quiz Arena
                            </button>
                            <button onClick={() => setShowRewardsShopModal(true)} className="w-full text-left px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-slate-800 rounded-lg flex items-center gap-2.5">
                                <Gem className="w-3.5 h-3.5" /> Rewards Shop
                            </button>
                            <button onClick={() => setAppMode(AppMode.ANALYTICS)} className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg flex items-center gap-2.5">
                                <LayoutDashboard className="w-3.5 h-3.5 text-slate-400" /> {t.app.dashboard}
                            </button>
                            <button onClick={() => setShowMobileModal(true)} className="w-full text-left px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-950/30 rounded-lg flex items-center gap-2.5 mt-0.5">
                                <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> Android App (APK)
                            </button>
                            <button onClick={handleFactoryReset} className="w-full text-left px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-950/20 rounded-lg flex items-center gap-2.5 mt-0.5">
                                <Power className="w-3.5 h-3.5" /> Factory Reset
                            </button>
                            <button onClick={handleSwitchAccount} className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg flex items-center gap-2.5 mt-0.5">
                                <Shield className="w-3.5 h-3.5 text-emerald-400" /> Switch / Lock Account
                            </button>
                            <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 rounded-lg flex items-center gap-2.5 mt-0.5">
                                <LogOut className="w-3.5 h-3.5" /> Log Out
                            </button>
                        </div>
                    </div>
                    <button className="md:hidden p-2 text-slate-400 hover:text-white" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        <Menu className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </nav>

        <main className="flex-1 w-full relative z-10">
            {appMode === AppMode.PROFILE ? (
                <ProfileSection
                    user={user}
                    xp={xp}
                    dailyXP={dailyXP}
                    streak={streak}
                    hearts={hearts}
                    gems={gems}
                    userLevel={userLevel}
                    levelProgress={levelProgress}
                    badges={badges}
                    quests={quests}
                    vocabularyCount={vocabularyCount}
                    translationsCount={translationsCount}
                    hasStreakFreeze={hasStreakFreeze}
                    hasDoubleXP={hasDoubleXP}
                    uiLanguage={uiLanguage}
                    onBack={() => setAppMode(AppMode.HOME)}
                    onUpdateUser={(updatedUser) => {
                        setUser(updatedUser);
                        setSavedAccount(updatedUser);
                    }}
                    onOpenShop={() => setShowRewardsShopModal(true)}
                    onOpenFlashcards={() => setShowFlashcardsModal(true)}
                    onShowToast={showToast}
                    onSwitchAccount={handleSwitchAccount}
                    onLogout={handleLogout}
                />
            ) : appMode === AppMode.QUIZ_ARENA ? (
                <QuizArena
                    currentLanguage={selectedLanguage || ALL_LANGUAGES[0]}
                    onBack={() => setAppMode(AppMode.HOME)}
                    userHearts={hearts}
                    userGems={gems}
                    hasDoubleXP={hasDoubleXP}
                    onDeductHeart={handleDeductHeart}
                    onCompleteQuiz={handleCompleteQuiz}
                    onShowToast={showToast}
                    onOpenShop={() => setShowRewardsShopModal(true)}
                />
            ) : appMode === AppMode.CHALLENGES ? (
                <ChallengesArena
                    currentLanguage={selectedLanguage || ALL_LANGUAGES[0]}
                    onBack={() => setAppMode(AppMode.HOME)}
                    userHearts={hearts}
                    userGems={gems}
                    hasDoubleXP={hasDoubleXP}
                    onDeductHeart={handleDeductHeart}
                    onAddRewards={handleAddRewards}
                    onShowToast={showToast}
                    onOpenShop={() => setShowRewardsShopModal(true)}
                />
            ) : appMode === AppMode.DONATION_DASHBOARD ? (
                renderDonationDashboard()
            ) : appMode === AppMode.ANALYTICS ? (
                renderAnalytics()
            ) : selectedLanguage ? (
                renderDashboard()
            ) : (
                renderLandingPage()
            )}
        </main>
        
        <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
             {showScrollTop && <button onClick={scrollToTop} className="p-4 bg-white text-black rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-110 transition-transform"><ArrowUp className="w-6 h-6 stroke-[3]" /></button>}
             {showScrollBottom && <button onClick={scrollToBottom} className="p-4 bg-black/40 backdrop-blur-xl text-white rounded-full shadow-lg border border-white/10 hover:bg-white/20 transition-all"><ArrowDown className="w-6 h-6 stroke-[3]" /></button>}
        </div>

        {showDonationModal && (
            <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-[2.5rem]">
                    <PaymentGateway 
                        amount={donationAmount} 
                        uiLanguage={uiLanguage}
                        onSuccess={handleDonateSuccess} 
                        onClose={() => setShowDonationModal(false)} 
                    />
                </div>
            </div>
        )}

        <SearchModal 
            isOpen={showSearchModal}
            onClose={() => setShowSearchModal(false)}
            onSelectLanguage={(lang) => {
                setSelectedLanguage(lang);
                setAppMode(AppMode.HOME);
            }}
            onNavigateMode={(mode) => setAppMode(mode)}
        />

        <RewardsShopModal
            isOpen={showRewardsShopModal}
            onClose={() => setShowRewardsShopModal(false)}
            gems={gems}
            hearts={hearts}
            streak={streak}
            onRefillHearts={handleRefillHearts}
            onBuyStreakFreeze={handleBuyStreakFreeze}
            onBuyDoubleXP={handleBuyDoubleXP}
            onRepairStreak={handleRepairStreak}
            hasStreakFreeze={hasStreakFreeze}
            hasDoubleXP={hasDoubleXP}
            onShowToast={showToast}
        />

        <FlashcardReviewModal
            isOpen={showFlashcardsModal}
            onClose={() => setShowFlashcardsModal(false)}
            vocabulary={savedVocabulary}
            currentLanguage={selectedLanguage || ALL_LANGUAGES[0]}
            uiLanguage={uiLanguage}
            userId={user?.id}
            hasDoubleXP={hasDoubleXP}
            onAddRewards={handleAddRewards}
            onShowToast={showToast}
        />

        <MobileAppModal 
            isOpen={showMobileModal} 
            onClose={() => setShowMobileModal(false)} 
            onShowToast={showToast} 
        />
        <OfflineIndicator />
    </div>
  );
};
