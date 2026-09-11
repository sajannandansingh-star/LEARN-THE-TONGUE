import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  updateProfile,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  collection, 
  query, 
  orderBy, 
  limit, 
  deleteDoc, 
  getDocFromServer,
  serverTimestamp
} from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';
import { User, VocabularyItem, TranslationHistoryItem, DonationRecord, LeaderboardEntry } from './types';

// Initialize Firebase App singleton
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore with specific database ID if provided
export const db = firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

// Initialize Firebase Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Test Connection (as recommended by Firebase integration guidelines)
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firestore client is offline or connecting:", error.message);
    }
    return false;
  }
}

// ----------------------------------------------------
// AUTHENTICATION SERVICES
// ----------------------------------------------------

export async function registerWithEmail(name: string, email: string, pass: string): Promise<User> {
  const cred = await createUserWithEmailAndPassword(auth, email, pass);
  await updateProfile(cred.user, { displayName: name });
  
  const user: User = {
    id: cred.user.uid,
    name: name || cred.user.displayName || email.split('@')[0],
    email: cred.user.email || email,
    joinedDate: new Date(),
    avatar: cred.user.photoURL || undefined
  };

  // Initial user doc in Firestore
  await setDoc(doc(db, 'users', user.id), {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar || '',
    xp: 100,
    dailyXP: 50,
    streak: 1,
    hearts: 5,
    gems: 500,
    userLevel: 'Beginner',
    levelProgress: 10,
    joinedDate: new Date().toISOString(),
    lastActive: new Date().toISOString()
  }, { merge: true });

  // Update leaderboard
  await updateLeaderboardEntry(user.id, user.name, 100, user.avatar);

  return user;
}

export async function loginWithEmail(email: string, pass: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(auth, email, pass);
  const user: User = {
    id: cred.user.uid,
    name: cred.user.displayName || email.split('@')[0],
    email: cred.user.email || email,
    joinedDate: new Date(cred.user.metadata.creationTime || Date.now()),
    avatar: cred.user.photoURL || undefined
  };

  // Update lastActive in Firestore
  try {
    await setDoc(doc(db, 'users', user.id), {
      lastActive: new Date().toISOString()
    }, { merge: true });
  } catch (e) {
    console.warn("Failed to touch lastActive:", e);
  }

  return user;
}

export async function loginWithGoogle(): Promise<User> {
  const cred = await signInWithPopup(auth, googleProvider);
  const user: User = {
    id: cred.user.uid,
    name: cred.user.displayName || cred.user.email?.split('@')[0] || 'Learner',
    email: cred.user.email || '',
    joinedDate: new Date(cred.user.metadata.creationTime || Date.now()),
    avatar: cred.user.photoURL || undefined
  };

  // Create/update user document in Firestore
  try {
    await setDoc(doc(db, 'users', user.id), {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar || '',
      lastActive: new Date().toISOString()
    }, { merge: true });

    // Ensure on leaderboard
    await updateLeaderboardEntry(user.id, user.name, 150, user.avatar);
  } catch (e) {
    console.warn("Google login Firestore sync warning:", e);
  }

  return user;
}

export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

// ----------------------------------------------------
// FIRESTORE CLOUD STORE SERVICES
// ----------------------------------------------------

export interface UserCloudData {
  id?: string;
  name?: string;
  email?: string;
  avatar?: string;
  bio?: string;
  nativeLanguage?: string;
  dailyGoalXP?: number;
  xp?: number;
  dailyXP?: number;
  streak?: number;
  hearts?: number;
  gems?: number;
  userLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  levelProgress?: number;
  selectedLanguageCode?: string;
  uiLanguage?: string;
  joinedDate?: string;
  lastActive?: string;
}

/**
 * Update user profile details in Firebase Auth, Firestore, and Leaderboard
 */
export async function updateUserProfileInCloud(
  userId: string, 
  profileUpdates: {
    name?: string;
    avatar?: string;
    bio?: string;
    nativeLanguage?: string;
    dailyGoalXP?: number;
  }
): Promise<void> {
  if (!userId) return;
  try {
    // 1. Update Firebase Auth displayName and photoURL if active
    if (auth.currentUser && auth.currentUser.uid === userId) {
      try {
        await updateProfile(auth.currentUser, {
          displayName: profileUpdates.name ?? auth.currentUser.displayName,
          photoURL: profileUpdates.avatar ?? auth.currentUser.photoURL
        });
      } catch (authErr) {
        console.warn("Firebase Auth updateProfile warning:", authErr);
      }
    }

    // 2. Update Firestore user doc
    const ref = doc(db, 'users', userId);
    await setDoc(ref, {
      ...profileUpdates,
      lastActive: new Date().toISOString()
    }, { merge: true });

    // 3. Update public leaderboard entry
    try {
      const userDoc = await getDoc(ref);
      const docData = userDoc.data();
      if (docData) {
        await updateLeaderboardEntry(
          userId, 
          profileUpdates.name || docData.name || 'Learner',
          docData.xp || 0,
          profileUpdates.avatar || docData.avatar
        );
      }
    } catch (e) {}
  } catch (err) {
    console.warn("Error updating user profile in cloud:", err);
    throw err;
  }
}

/**
 * Save or update user learning stats in Firestore
 */
export async function syncUserProgressToCloud(userId: string, data: UserCloudData): Promise<void> {
  if (!userId) return;
  try {
    const ref = doc(db, 'users', userId);
    await setDoc(ref, {
      ...data,
      lastActive: new Date().toISOString()
    }, { merge: true });

    if (data.xp !== undefined) {
      // Also sync to global leaderboard
      const userDoc = await getDoc(ref);
      const name = userDoc.data()?.name || 'Learner';
      const avatar = userDoc.data()?.avatar;
      await updateLeaderboardEntry(userId, name, data.xp, avatar);
    }
  } catch (err) {
    console.warn("Firestore sync error:", err);
  }
}

/**
 * Fetch full user progress from Firestore
 */
export async function loadUserProgressFromCloud(userId: string): Promise<UserCloudData | null> {
  if (!userId) return null;
  try {
    const snap = await getDoc(doc(db, 'users', userId));
    if (snap.exists()) {
      return snap.data() as UserCloudData;
    }
  } catch (err) {
    console.warn("Firestore load error:", err);
  }
  return null;
}

/**
 * Save a vocabulary word into /users/{userId}/vocabulary/{vocabId}
 */
export async function saveVocabularyToCloud(userId: string, item: VocabularyItem): Promise<void> {
  if (!userId || !item.id) return;
  try {
    const ref = doc(db, 'users', userId, 'vocabulary', item.id);
    await setDoc(ref, {
      id: item.id,
      word: item.word,
      nativeWord: item.nativeWord || '',
      meaning: item.meaning,
      ipa: item.ipa || '',
      romanization: item.romanization || '',
      language: item.language,
      languageCode: item.languageCode,
      dateAdded: (item.dateAdded instanceof Date ? item.dateAdded : new Date()).toISOString(),
      masteryLevel: item.masteryLevel || 1
    });
  } catch (err) {
    console.warn("Error saving vocabulary:", err);
  }
}

/**
 * Load user's saved vocabulary items from Firestore
 */
export async function loadVocabularyFromCloud(userId: string): Promise<VocabularyItem[]> {
  if (!userId) return [];
  try {
    const q = query(collection(db, 'users', userId, 'vocabulary'), orderBy('dateAdded', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map(d => {
      const data = d.data();
      return {
        id: data.id || d.id,
        word: data.word,
        nativeWord: data.nativeWord || '',
        meaning: data.meaning,
        ipa: data.ipa || '',
        romanization: data.romanization || '',
        language: data.language,
        languageCode: data.languageCode,
        dateAdded: new Date(data.dateAdded || Date.now()),
        masteryLevel: data.masteryLevel || 1
      } as VocabularyItem;
    });
  } catch (err) {
    console.warn("Error loading vocabulary:", err);
    return [];
  }
}

/**
 * Delete a vocabulary word from Firestore
 */
export async function deleteVocabularyFromCloud(userId: string, vocabId: string): Promise<void> {
  if (!userId || !vocabId) return;
  try {
    await deleteDoc(doc(db, 'users', userId, 'vocabulary', vocabId));
  } catch (err) {
    console.warn("Error deleting vocabulary:", err);
  }
}

/**
 * Save translation entry to /users/{userId}/translations/{id}
 */
export async function saveTranslationToCloud(userId: string, item: TranslationHistoryItem): Promise<void> {
  if (!userId || !item.id) return;
  try {
    const ref = doc(db, 'users', userId, 'translations', item.id);
    await setDoc(ref, {
      id: item.id,
      sourceText: item.sourceText,
      translatedText: item.translatedText,
      sourceLang: item.sourceLang,
      targetLang: item.targetLang,
      timestamp: (item.timestamp instanceof Date ? item.timestamp : new Date()).toISOString(),
      isFavorite: !!item.isFavorite
    });
  } catch (err) {
    console.warn("Error saving translation history:", err);
  }
}

/**
 * Load translation history from Firestore
 */
export async function loadTranslationsFromCloud(userId: string): Promise<TranslationHistoryItem[]> {
  if (!userId) return [];
  try {
    const q = query(collection(db, 'users', userId, 'translations'), orderBy('timestamp', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map(d => {
      const data = d.data();
      return {
        id: data.id || d.id,
        sourceText: data.sourceText,
        translatedText: data.translatedText,
        sourceLang: data.sourceLang,
        targetLang: data.targetLang,
        timestamp: new Date(data.timestamp || Date.now()),
        isFavorite: data.isFavorite
      } as TranslationHistoryItem;
    });
  } catch (err) {
    console.warn("Error loading translation history:", err);
    return [];
  }
}

/**
 * Save donation / supporter record to Firestore
 */
export async function saveDonationToCloud(userId: string, record: DonationRecord): Promise<void> {
  if (!userId || !record.id) return;
  try {
    const ref = doc(db, 'users', userId, 'donations', record.id);
    await setDoc(ref, {
      id: record.id,
      userId,
      donorName: record.donorName,
      amount: record.amount,
      currency: record.currency,
      method: record.method,
      date: (record.date instanceof Date ? record.date : new Date()).toISOString(),
      status: record.status,
      isRecurring: record.isRecurring
    });
  } catch (err) {
    console.warn("Error saving donation to cloud:", err);
  }
}

/**
 * Update user entry on public leaderboard
 */
export async function updateLeaderboardEntry(userId: string, name: string, xp: number, avatar?: string): Promise<void> {
  if (!userId) return;
  try {
    await setDoc(doc(db, 'leaderboard', userId), {
      userId,
      name,
      xp,
      avatar: avatar || name.substring(0, 2).toUpperCase(),
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (err) {
    console.warn("Error updating leaderboard:", err);
  }
}

/**
 * Fetch top leaderboard entries from Firestore
 */
export async function loadLeaderboardFromCloud(): Promise<LeaderboardEntry[]> {
  try {
    const q = query(collection(db, 'leaderboard'), orderBy('xp', 'desc'), limit(20));
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs.map(d => {
        const data = d.data();
        return {
          id: d.id,
          name: data.name || 'Learner',
          xp: data.xp || 0,
          avatar: data.avatar || 'L'
        };
      });
    }
  } catch (err) {
    console.warn("Error loading cloud leaderboard:", err);
  }
  return [];
}
