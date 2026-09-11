
import { Language, UiLanguage, Badge, LeaderboardEntry, Quest } from './types';
import { MessageCircle, Mic, Globe, Zap, Flame, Award, Star, Crown, Shield, Headphones, Smartphone, Layers, Trophy, CheckCircle, Book, Compass, Ghost, Coffee, Heart, Sparkles, Plane, Briefcase, ShoppingBag } from 'lucide-react';

// Gemini Models
export const MODEL_CHAT_PRO = 'gemini-3.8-flash';
export const MODEL_LIVE = 'gemini-3.1-flash-live-preview';
export const MODEL_FLASH = 'gemini-3.8-flash';
export const MODEL_FLASH_LITE = 'gemini-3.1-flash-lite';
export const MODEL_TTS = 'gemini-3.1-flash-tts-preview';

// --- Language Data Categorized ---

export const INDIAN_LANGUAGES: Language[] = [
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', flag: '🇮🇳' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली', flag: '🇮🇳' },
  { code: 'sat', name: 'Santali', nativeName: 'संथाली', flag: '🇮🇳' },
  { code: 'ks', name: 'Kashmiri', nativeName: 'कश्मीरी', flag: '🇮🇳' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', flag: '🇳🇵' },
  { code: 'gom', name: 'Konkani', nativeName: 'कोंकणी', flag: '🇮🇳' },
  { code: 'sd', name: 'Sindhi', nativeName: 'सिंधी', flag: '🇮🇳' },
  { code: 'doi', name: 'Dogri', nativeName: 'डोगरी', flag: '🇮🇳' },
  { code: 'mni', name: 'Manipuri', nativeName: 'মৈতৈলোন্', flag: '🇮🇳' },
  { code: 'brx', name: 'Bodo', nativeName: 'बड़ो', flag: '🇮🇳' },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', flag: '🇮🇳' },
];

export const ASIAN_LANGUAGES: Language[] = [
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'zh', name: 'Mandarin', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', flag: '🇲🇾' },
  { code: 'tl', name: 'Filipino', nativeName: 'Filipino', flag: '🇵🇭' },
  { code: 'my', name: 'Burmese', nativeName: 'မြန်မာစာ', flag: '🇲🇲' },
  { code: 'km', name: 'Khmer', nativeName: 'ខ្មែរ', flag: '🇰🇭' },
  { code: 'lo', name: 'Lao', nativeName: 'ລາວ', flag: '🇱🇦' },
  { code: 'mn', name: 'Mongolian', nativeName: 'Монгол', flag: '🇲🇳' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල', flag: '🇱🇰' },
  { code: 'uz', name: 'Uzbek', nativeName: 'Oʻzbek', flag: '🇺🇿' },
  { code: 'kk', name: 'Kazakh', nativeName: 'Qazaqsha', flag: '🇰🇿' },
];

export const MIDDLE_EASTERN_LANGUAGES: Language[] = [
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', flag: '🇮🇷' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱' },
  { code: 'ku', name: 'Kurdish', nativeName: 'Kurdî', flag: '🇮🇶' },
  { code: 'az', name: 'Azerbaijani', nativeName: 'Azərbaycan', flag: '🇦🇿' },
  { code: 'hy', name: 'Armenian', nativeName: 'Հայերեն', flag: '🇦🇲' },
  { code: 'ka', name: 'Georgian', nativeName: 'ქართული', flag: '🇬🇪' },
  { code: 'ps', name: 'Pashto', nativeName: 'پښتو', flag: '🇦🇫' },
];

export const EUROPEAN_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', flag: '🇩🇰' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', flag: '🇫🇮' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk', flag: '🇳🇴' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', flag: '🇭🇺' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', flag: '🇷🇴' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', flag: '🇺🇦' },
  { code: 'sr', name: 'Serbian', nativeName: 'Српски', flag: '🇷🇸' },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', flag: '🇭🇷' },
  { code: 'bs', name: 'Bosnian', nativeName: 'Bosanski', flag: '🇧🇦' },
  { code: 'sq', name: 'Albanian', nativeName: 'Shqip', flag: '🇦🇱' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', flag: '🇨🇿' },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina', flag: '🇸🇰' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български', flag: '🇧🇬' },
  { code: 'ca', name: 'Catalan', nativeName: 'Català', flag: '🇪🇸' },
  { code: 'eu', name: 'Basque', nativeName: 'Euskara', flag: '🇪🇸' },
  { code: 'gl', name: 'Galician', nativeName: 'Galego', flag: '🇪🇸' },
  { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių', flag: '🇱🇹' },
  { code: 'lv', name: 'Latvian', nativeName: 'Latviešu', flag: '🇱🇻' },
  { code: 'et', name: 'Estonian', nativeName: 'Eesti', flag: '🇪🇪' },
  { code: 'is', name: 'Icelandic', nativeName: 'Íslenska', flag: '🇮🇸' },
  { code: 'ga', name: 'Irish', nativeName: 'Gaeilge', flag: '🇮🇪' },
  { code: 'cy', name: 'Welsh', nativeName: 'Cymraeg', flag: '🇬🇧' },
  { code: 'mt', name: 'Maltese', nativeName: 'Malti', flag: '🇲🇹' },
];

export const AFRICAN_LANGUAGES: Language[] = [
  { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', flag: '🇹🇿' },
  { code: 'st', name: 'Sotho', nativeName: 'Sesotho', flag: '🇱🇸' },
  { code: 'tn', name: 'Tswana', nativeName: 'Setswana', flag: '🇧🇼' },
  { code: 'so', name: 'Somali', nativeName: 'Soomaaliga', flag: '🇸🇴' },
  { code: 'ny', name: 'Chichewa', nativeName: 'ChiCheŵa', flag: '🇲🇼' },
  { code: 'ff', name: 'Fula', nativeName: 'Fulfulde', flag: '🇸🇳' },
  { code: 'rw', name: 'Kinyarwanda', nativeName: 'Ikinyarwanda', flag: '🇷🇼' },
  { code: 'rn', name: 'Kirundi', nativeName: 'Ikirundi', flag: '🇧🇮' },
  { code: 'ti', name: 'Tigrinya', nativeName: 'ትግርኛ', flag: '🇪🇷' },
  { code: 'zgh', name: 'Tamazight', nativeName: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', flag: '🇲🇦' },
  { code: 'yo', name: 'Yoruba', nativeName: 'Yorùbá', flag: '🇳🇬' },
  { code: 'ig', name: 'Igbo', nativeName: 'Igbo', flag: '🇳🇬' },
  { code: 'ha', name: 'Hausa', nativeName: 'Harshen Hausa', flag: '🇳🇬' },
  { code: 'zu', name: 'Zulu', nativeName: 'isiZulu', flag: '🇿🇦' },
  { code: 'xh', name: 'Xhosa', nativeName: 'isiXhosa', flag: '🇿🇦' },
  { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹' },
  { code: 'mg', name: 'Malagasy', nativeName: 'Malagasy', flag: '🇲🇬' },
  { code: 'sn', name: 'Shona', nativeName: 'ChiShona', flag: '🇿🇼' },
];

export const AMERICAS_LANGUAGES: Language[] = [
  { code: 'ay', name: 'Aymara', nativeName: 'Aymar aru', flag: '🇧🇴' },
  { code: 'gn', name: 'Guarani', nativeName: 'Avañe\'ẽ', flag: '🇵🇾' },
  { code: 'qu', name: 'Quechua', nativeName: 'Runa Simi', flag: '🇵🇪' },
];

export const OCEANIAN_LANGUAGES: Language[] = [
    { code: 'mi', name: 'Maori', nativeName: 'Māori', flag: '🇳🇿' },
    { code: 'sm', name: 'Samoan', nativeName: 'Gagana faʻa Sāmoa', flag: '🇼🇸' },
    { code: 'fj', name: 'Fijian', nativeName: 'Vosa Vakaviti', flag: '🇫🇯' },
    { code: 'haw', name: 'Hawaiian', nativeName: 'ʻŌlelo Hawaiʻi', flag: '🇺🇸' },
    { code: 'to', name: 'Tongan', nativeName: 'Lea Faka-Tonga', flag: '🇹🇴' },
];

export const WORLD_LANGUAGES = [...ASIAN_LANGUAGES, ...MIDDLE_EASTERN_LANGUAGES, ...EUROPEAN_LANGUAGES, ...AFRICAN_LANGUAGES, ...AMERICAS_LANGUAGES, ...OCEANIAN_LANGUAGES];
export const ALL_LANGUAGES = [...WORLD_LANGUAGES, ...INDIAN_LANGUAGES];

export const SYSTEM_INSTRUCTION_BASE = `You are an expert language tutor. 
Your goal is to help the user practice the target language. 
Be encouraging, patient, and helpful. 
Correct grammar and pronunciation mistakes gently but clearly. 
If the user speaks in their native language, translate and guide them back to the target language.`;

export const UI_LANGUAGES: UiLanguage[] = ['en', 'es', 'fr', 'hi'];

export const DICTIONARY: Record<UiLanguage, any> = {
    en: {
        app: {
            title: "LEARN THE TONGUE",
            subtitle: "Creative Language AI",
            searchPlaceholder: "Discover a new language...",
            indianLanguages: "Indian Languages",
            asianLanguages: "Asian Languages",
            middleEasternLanguages: "Middle Eastern Languages",
            europeanLanguages: "European Languages",
            africanLanguages: "African Languages",
            americasLanguages: "Languages of the Americas",
            oceanianLanguages: "Oceanian Languages",
            globalLanguages: "Languages from Other Countries",
            switchLanguage: "Switch Language",
            liveConversation: "Live Conversation",
            freeAccess: "Free Access",
            startSession: "Start Session",
            poweredBy: "Powered by Gemini",
            dashboard: "Progress",
            analytics: "Analytics",
            community: "Community",
            learning: "Learning",
            activeSession: "Active Session",
            notFound: "No languages found matching",
            available: "available",
            support: "Support",
            totalVisits: "Total Visits",
            online: "Online",
            donate: "Donate",
            learningPath: "Learning Path",
            currentLevel: "Current Level",
            nextLevel: "Next Level",
            beginner: "Beginner",
            intermediate: "Intermediate",
            advanced: "Advanced",
            recommendation: "Recommended for you",
            pathMsg: "Complete challenges to level up!",
            dailyQuests: "Daily Quests",
            completed: "Completed"
        },
        chat: {
            title: "Tutor",
            proTip: "Pro Tip: Select a scenario to practice real-world conversations!",
            typeMessage: "Type your message in",
            you: "You",
            aiTutor: "AI Tutor",
            scenarios: {
                general: "General Tutor",
                cafe: "At the Café",
                travel: "Travel & Directions",
                business: "Job Interview",
                shopping: "Shopping"
            }
        },
        live: {
            conversationMode: "Conversation Mode",
            speaking: "Speaking",
            connecting: "Connecting to LEARN THE TONGUE...",
            endSession: "End Session",
            poweredBy: "Powered by Gemini Live API. Speak naturally."
        },
        pronunciation: {
            title: "Pronunciation Coach",
            recording: "Recording... Tap to analyze",
            analyzing: "AI Analyzing Speech...",
            tapToPractice: "Tap microphone to practice",
            fluencyScore: "Fluency Score",
            excellent: "Excellent!",
            keepPracticing: "Keep practicing",
            youSaid: "You said",
            betterWay: "Better way to say it",
            getChallenge: "Get Challenge",
            challengeLoading: "Creating Challenge..."
        },
        translator: {
            title: "Fast Translator",
            recentHistory: "Recent History",
            clear: "Clear",
            noHistory: "No history yet.",
            sourceText: "Source Text",
            typeToTranslate: "Type to translate...",
            translation: "Translation..."
        },
        donate: {
            title: "Support Our Mission",
            secure: "100% Secure Payment",
            details: "Your contribution helps us keep education free for everyone.",
            name: "Full Name",
            email: "Email Address",
            phone: "Phone Number",
            amount: "Select Amount",
            custom: "Custom Amount",
            monthly: "Make this a monthly donation",
            pay: "Donate Securely",
            success: "Donation Successful!",
            receipt: "Download Receipt",
            currency: "Currency",
            methods: {
                card: "Cards (Credit/Debit)",
                upi: "UPI / QR Code",
                netbanking: "Net Banking",
                wallet: "Wallets"
            }
        }
    },
    es: {
        app: {
            title: "LEARN THE TONGUE",
            subtitle: "IA Creativa de Idiomas",
            searchPlaceholder: "Descubre un nuevo idioma...",
            indianLanguages: "Idiomas Indios",
            asianLanguages: "Idiomas Asiáticos",
            middleEasternLanguages: "Idiomas de Oriente Medio",
            europeanLanguages: "Idiomas Europeos",
            africanLanguages: "Idiomas Africanos",
            americasLanguages: "Idiomas de las Américas",
            oceanianLanguages: "Idiomas de Oceanía",
            globalLanguages: "Idiomas de Otros Países",
            switchLanguage: "Cambiar Idioma",
            liveConversation: "Conversación en Vivo",
            freeAccess: "Acceso Gratuito",
            startSession: "Iniciar Sesión",
            poweredBy: "Impulsado por Gemini",
            dashboard: "Progreso",
            analytics: "Analítica",
            community: "Comunidad",
            learning: "Aprendiendo",
            activeSession: "Sesión Activa",
            notFound: "No se encontraron idiomas que coincidan con",
            available: "disponibles",
            support: "Apoyo",
            totalVisits: "Visitas Totales",
            online: "En línea",
            donate: "Donar",
            learningPath: "Ruta de Aprendizaje",
            currentLevel: "Nivel Actual",
            nextLevel: "Siguiente Nivel",
            beginner: "Principiante",
            intermediate: "Intermedio",
            advanced: "Avanzado",
            recommendation: "Recomendado para ti",
            pathMsg: "¡Completa desafíos para subir de nivel!",
            dailyQuests: "Misiones Diarias",
            completed: "Completado"
        },
        chat: {
            title: "Tutor",
            proTip: "Consejo Pro: ¡Selecciona un escenario para practicar conversaciones reales!",
            typeMessage: "Escribe tu mensaje en",
            you: "Tú",
            aiTutor: "Tutor IA",
            scenarios: {
                general: "Tutor General",
                cafe: "En la Cafetería",
                travel: "Viajes y Direcciones",
                business: "Entrevista de Trabajo",
                shopping: "De Compras"
            }
        },
        live: {
            conversationMode: "Modo Conversación",
            speaking: "Hablando",
            connecting: "Conectando a LEARN THE TONGUE...",
            endSession: "Terminar Sesión",
            poweredBy: "Impulsado por Gemini Live API. Habla naturalmente."
        },
        pronunciation: {
            title: "Entrenador de Pronunciación",
            recording: "Grabando... Toca para analizar",
            analyzing: "IA Analyse la Parole...",
            tapToPractice: "Toca el micrófono para practicar",
            fluencyScore: "Puntuación de Fluidez",
            excellent: "¡Excelente!",
            keepPracticing: "Sigue practicando",
            youSaid: "Dijiste",
            betterWay: "Mejor forma de decirlo",
            getChallenge: "Desafío",
            challengeLoading: "Creando..."
        },
        translator: {
            title: "Traductor Rápido",
            recentHistory: "Historial Reciente",
            clear: "Borrar",
            noHistory: "Sin historial aún.",
            sourceText: "Texto Origen",
            typeToTranslate: "Escribe para traducir...",
            translation: "Traducción..."
        },
        donate: {
            title: "Apoya Nuestra Misión",
            secure: "Pago 100% Seguro",
            details: "Tu contribución nos ayuda a mantener la educación gratuita.",
            name: "Nombre Completo",
            email: "Correo Electrónico",
            phone: "Teléfono",
            amount: "Seleccionar Cantidad",
            custom: "Cantidad Personalizada",
            monthly: "Hacer donación mensual",
            pay: "Donar Seguramente",
            success: "¡Donación Exitosa!",
            receipt: "Descargar Recibo",
            currency: "Moneda",
            methods: {
                card: "Tarjetas",
                upi: "UPI / QR",
                netbanking: "Banca en Línea",
                wallet: "Billeteras"
            }
        }
    },
    fr: {
        app: {
            title: "LEARN THE TONGUE",
            subtitle: "IA Linguistique Créative",
            searchPlaceholder: "Découvrir une nouvelle langue...",
            indianLanguages: "Langues Indiennes",
            asianLanguages: "Langues Asiatiques",
            middleEasternLanguages: "Langues du Moyen-Orient",
            europeanLanguages: "Langues Européennes",
            africanLanguages: "Langues Africaines",
            americasLanguages: "Langues des Amériques",
            oceanianLanguages: "Langues d'Océanie",
            globalLanguages: "Langues d'Autres Pays",
            switchLanguage: "Changer de Langue",
            liveConversation: "Conversation en Direct",
            freeAccess: "Accès Gratuit",
            startSession: "Démarrer Session",
            poweredBy: "Propulsé par Gemini",
            dashboard: "Progrès",
            analytics: "Analytique",
            community: "Communauté",
            learning: "Apprentissage",
            activeSession: "Session Active",
            notFound: "Aucune langue trouvée correspondant à",
            available: "disponibles",
            support: "Soutien",
            totalVisits: "Visites Totales",
            online: "En ligne",
            donate: "Faire un don",
            learningPath: "Parcours d'Apprentissage",
            currentLevel: "Niveau Actuel",
            nextLevel: "Niveau Suivant",
            beginner: "Débutant",
            intermediate: "Intermédiaire",
            advanced: "Avancé",
            recommendation: "Recommandé pour vous",
            pathMsg: "Relevez des défis pour passer au niveau supérieur !",
            dailyQuests: "Quêtes Quotidiennes",
            completed: "Terminé"
        },
        chat: {
            title: "Tuteur",
            proTip: "Conseil Pro: Sélectionnez un scénario pour pratiquer des conversations réelles !",
            typeMessage: "Tapez votre message en",
            you: "Vous",
            aiTutor: "Tuteur IA",
            scenarios: {
                general: "Tuteur Général",
                cafe: "Au Café",
                travel: "Voyages & Directions",
                business: "Entretien d'Embauche",
                shopping: "Shopping"
            }
        },
        live: {
            conversationMode: "Mode Conversation",
            speaking: "Parlant",
            connecting: "Connexion à LEARN THE TONGUE...",
            endSession: "Terminar Session",
            poweredBy: "Propulsé par Gemini Live API. Parlez naturellement."
        },
        pronunciation: {
            title: "Coach de Prononciation",
            recording: "Enregistrement... Appuyez pour analyser",
            analyzing: "IA Analyse la Parole...",
            tapToPractice: "Appuyez sur le micro pour pratiquer",
            fluencyScore: "Score de Fluidité",
            excellent: "Excellent !",
            keepPracticing: "Continuez à pratiquer",
            youSaid: "Vous avez dit",
            betterWay: "Meilleure façon de le dire",
            getChallenge: "Défi",
            challengeLoading: "Création..."
        },
        translator: {
            title: "Traducteur Rapide",
            recentHistory: "Historique Récent",
            clear: "Effacer",
            noHistory: "Pas encore d'historique.",
            sourceText: "Texte Source",
            typeToTranslate: "Tapez pour traduire...",
            translation: "Traduction..."
        },
        donate: {
            title: "Soutenez Notre Mission",
            secure: "Paiement 100% Sécurisé",
            details: "Votre contribution aide à garder l'éducation gratuite.",
            name: "Nom Complet",
            email: "Email",
            phone: "Téléphone",
            amount: "Choisir le Montant",
            custom: "Autre Montant",
            monthly: "Don mensuel",
            pay: "Faire un Don",
            success: "Don Réussi !",
            receipt: "Télécharger le Reçu",
            currency: "Devise",
            methods: {
                card: "Cartes",
                upi: "UPI / QR",
                netbanking: "Banque en Ligne",
                wallet: "Portefeuilles"
            }
        }
    },
    hi: {
        app: {
            title: "LEARN THE TONGUE",
            subtitle: "रचनात्मक भाषा एआई",
            searchPlaceholder: "एक नई भाषा खोजें...",
            indianLanguages: "भारतीय भाषाएँ",
            asianLanguages: "एशियाई भाषाएँ",
            middleEasternLanguages: "मध्य पूर्वी भाषाएँ",
            europeanLanguages: "यूरोपीय भाषाएँ",
            africanLanguages: "अफ़्रीकी भाषाएँ",
            americasLanguages: "अमेरिका की भाषाएँ",
            oceanianLanguages: "ओशिनियाई भाषाएँ",
            globalLanguages: "अन्य देशों की भाषाएँ",
            switchLanguage: "भाषा बदलें",
            liveConversation: "लाइव बातचीत",
            freeAccess: "मुफ़्त ऐक्सेस",
            startSession: "सत्र शुरू करें",
            poweredBy: "जेमिनी द्वारा संचालित",
            dashboard: "प्रगति",
            analytics: "एनालिटिक्स",
            community: "समुदाय",
            learning: "सीख रहे हैं",
            activeSession: "सक्रिय सत्र",
            notFound: "कोई भाषा नहीं मिली",
            available: "उपलब्ध",
            support: "समर्थन",
            totalVisits: "कुल विज़िट",
            online: "ऑनलाइन",
            donate: "दान करें",
            learningPath: "सीखने का रास्ता",
            currentLevel: "वर्तमान स्तर",
            nextLevel: "अगला स्तर",
            beginner: "शुरुआती",
            intermediate: "मध्यवर्ती",
            advanced: "उन्नत",
            recommendation: "आपके लिए अनुशंसित",
            pathMsg: "स्तर बढ़ाने के लिए चुनौतियों को पूरा करें!",
            dailyQuests: "दैनिक कार्य",
            completed: "पूर्ण"
        },
        chat: {
            title: "ट्यूटर",
            proTip: "प्रो टिप: वास्तविक बातचीत का अभ्यास करने के लिए एक परिदृश्य चुनें!",
            typeMessage: "अपना संदेश लिखें",
            you: "आप",
            aiTutor: "एआई ट्यूटर",
            scenarios: {
                general: "सामान्य ट्यूटर",
                cafe: "कैफे में",
                travel: "यात्रा और दिशा-निर्देश",
                business: "नौकरी का साक्षात्कार",
                shopping: "खरीदारी"
            }
        },
        live: {
            conversationMode: "बातचीत मोड",
            speaking: "बोल रहे हैं",
            connecting: "LEARN THE TONGUE से जुड़ रहा है...",
            endSession: "सत्र समाप्त करें",
            poweredBy: "जेमिनी लाइव एपीआई द्वारा संचालित। स्वाभाविक रूप से बोलें।"
        },
        pronunciation: {
            title: "उच्चारण कोच",
            recording: "रिकॉर्डिंग... विश्लेषण के लिए टैप करें",
            analyzing: "एआई भाषण का विश्लेषण कर रहा है...",
            tapToPractice: "अभ्यास के लिए माइक पर टैप करें",
            fluencyScore: "प्रवाह स्कोर",
            excellent: "बहुत बढ़िया!",
            keepPracticing: "अभ्यास करते रहें",
            youSaid: "आपने कहा",
            betterWay: "कहने का बेहतर तरीका",
            getChallenge: "चुनौती लें",
            challengeLoading: "बना रहा है..."
        },
        translator: {
            title: "तेज़ अनुवादक",
            recentHistory: "हाल का इतिहास",
            clear: "साफ़ करें",
            noHistory: "अभी कोई इतिहास नहीं।",
            sourceText: "स्रोत पाठ",
            typeToTranslate: "अनुवाद के लिए टाइप करें...",
            translation: "अनुवाद..."
        },
        donate: {
            title: "हमारे मिशन का समर्थन करें",
            secure: "100% सुरक्षित भुगतान",
            details: "आपका योगदान शिक्षा को सभी के लिए मुफ़्त रखने में मदद करता है।",
            name: "पूरा नाम",
            email: "ईमेल पता",
            phone: "फ़ोन नंबर",
            amount: "राशि चुनें",
            custom: "कस्टम राशि",
            monthly: "मासिक दान करें",
            pay: "सुरक्षित दान करें",
            success: "दान सफल!",
            receipt: "रसीद डाउनलोड करें",
            currency: "मुद्रा",
            methods: {
                card: "कार्ड (क्रेडिट/डेबिट)",
                upi: "यूपीआई / क्यूआर",
                netbanking: "नेट बैंकिंग",
                wallet: "वॉलेट"
            }
        }
    }
};

export const MOCK_BADGES: Badge[] = [
    { id: 'first_step', name: 'First Step', description: 'Complete your first lesson or chat', icon: Globe, color: 'text-blue-500 bg-blue-100', unlocked: true },
    { id: 'chatterbox', name: 'Chatterbox', description: 'Send 50 messages to the AI Tutor', icon: MessageCircle, color: 'text-violet-500 bg-violet-100', unlocked: false },
    { id: 'polyglot', name: 'Polyglot', description: 'Practice 3 different languages', icon: Globe, color: 'text-emerald-500 bg-emerald-100', unlocked: false },
    { id: 'streak_7', name: '7 Day Streak', description: 'Practice for 7 days in a row', icon: Flame, color: 'text-orange-500 bg-orange-100', unlocked: false },
    { id: 'pronunciation_master', name: 'Voice Master', description: 'Score 90+ in Pronunciation Coach', icon: Mic, color: 'text-rose-500 bg-rose-100', unlocked: false },
    { id: 'speedy', name: 'Speedy Translator', description: 'Translate 20 phrases', icon: Zap, color: 'text-yellow-500 bg-yellow-100', unlocked: true },
];

export const DAILY_QUESTS: Quest[] = [
    { id: 'q1', task: 'Send 5 messages in Chat', type: 'chat', target: 5, current: 0, xpReward: 50, completed: false },
    { id: 'q2', task: 'Perfect 2 pronunciations', type: 'speak', target: 2, current: 0, xpReward: 75, completed: false },
    { id: 'q3', task: 'Translate 5 phrases', type: 'translate', target: 5, current: 0, xpReward: 30, completed: false },
];

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
    { id: 'u1', name: 'Sarah J.', xp: 12500, avatar: 'SJ' },
    { id: 'u2', name: 'Mike T.', xp: 11200, avatar: 'MT' },
    { id: 'u3', name: 'You', xp: 9850, avatar: 'JD', isCurrentUser: true },
    { id: 'u4', name: 'Aisha K.', xp: 9200, avatar: 'AK' },
    { id: 'u5', name: 'Leo R.', xp: 8750, avatar: 'LR' },
];

export const APP_FEATURES = [
    { 
        id: 'live', 
        title: 'Native Voice AI', 
        desc: 'Experience zero-latency conversations with our advanced Gemini Live model. It feels like talking to a real native speaker.',
        icon: Headphones
    },
    { 
        id: 'chat', 
        title: 'Smart Roleplay', 
        desc: 'Practice real-world scenarios like ordering coffee, job interviews, or asking for directions with context-aware AI.',
        icon: MessageCircle
    },
    { 
        id: 'pronounce', 
        title: 'Fluency Analytics', 
        desc: 'Get instant, granular feedback on your pronunciation and grammar. We identify mistakes and suggest better phrasing.',
        icon: Mic
    },
    { 
        id: 'gamify', 
        title: 'Gamified Growth', 
        desc: 'Stay motivated with daily streaks, leaderboards, and tiered achievements that reward consistent practice.',
        icon: Trophy
    }
];

export const FOOTER_LINKS = {
    product: ['Features', 'Pricing', 'Enterprise', 'Changelog', 'Documentation'],
    company: ['About Us', 'Careers', 'Blog', 'Contact', 'Partners'],
    legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
    social: ['Twitter', 'GitHub', 'Discord', 'LinkedIn']
};

export const STORY_GENRES = [
  { id: 'mystery', name: 'Mystery', icon: Ghost, prompt: 'A mysterious event in a small town' },
  { id: 'travel', name: 'Travel', icon: Compass, prompt: 'Backpacking through a new city' },
  { id: 'fantasy', name: 'Fantasy', icon: Sparkles, prompt: 'A magical kingdom discovery' },
  { id: 'romance', name: 'Romance', icon: Heart, prompt: 'A chance meeting at a cafe' },
  { id: 'daily', name: 'Daily Life', icon: Coffee, prompt: 'A funny misunderstanding at work' },
  { id: 'scifi', name: 'Sci-Fi Future', icon: Zap, prompt: 'A futuristic multilingual space outpost' }
];

export interface DrillItem {
  phrase: string;
  ipa: string;
  romanization?: string;
  meaning: string;
  focusSound: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Master';
  tip: string;
}

export const TONGUE_TWISTERS_MAP: Record<string, DrillItem[]> = {
  es: [
    {
      phrase: 'Tres tristes tigres tragaban trigo en un trigal.',
      ipa: '/tɾes ˈtɾis.tes ˈti.ɣɾes tɾaˈɣa.βan ˈtɾi.ɣo en un tɾiˈɣal/',
      meaning: 'Three sad tigers swallowed wheat in a wheat field.',
      focusSound: 'Trilled & Tapped R (/r/, /ɾ/)',
      difficulty: 'Intermediate',
      tip: 'Keep the tongue tip relaxed against the upper palate behind front teeth.'
    },
    {
      phrase: 'El perro de San Roque no tiene rabo porque Ramón Ramírez se lo ha cortado.',
      ipa: '/el ˈpe.ro ðe san ˈro.ke no ˈtje.ne ˈra.βo/',
      meaning: "San Roque's dog has no tail because Ramon Ramirez cut it off.",
      focusSound: 'Strong Double R (/rr/)',
      difficulty: 'Master',
      tip: 'Exhale with steady pressure to vibrate the tip of the tongue 2-3 times.'
    }
  ],
  fr: [
    {
      phrase: 'Un chasseur sachant chasser sans son chien est un bon chasseur.',
      ipa: '/œ̃ ʃa.sœʁ sa.ʃɑ̃ ʃa.se sɑ̃ sɔ̃ ʃjɛ̃ ɛ tœ̃ bɔ̃ ʃa.sœʁ/',
      meaning: 'A hunter who knows how to hunt without his dog is a good hunter.',
      focusSound: 'Nasal Vowels & /ʃ/ vs /s/',
      difficulty: 'Intermediate',
      tip: 'Distinguish soft "ch" (/ʃ/) from sharp "s" (/s/) without moving your jaw abruptly.'
    },
    {
      phrase: 'Les chaussettes de l\'archiduchesse sont-elles sèches, archi-sèches ?',
      ipa: '/le ʃo.sɛt də laʁ.ʃi.dy.ʃɛs sɔ̃.t‿ɛl sɛʃ aʁ.ʃi.sɛʃ/',
      meaning: "Are the archduchess's socks dry, very dry?",
      focusSound: 'Guttural R (/ʁ/) & French U (/y/)',
      difficulty: 'Master',
      tip: 'Pucker lips tightly for "u" (/y/) like whistling, and vibrate the uvula gently for "r".'
    }
  ],
  hi: [
    {
      phrase: 'समझ समझ के समझ को समझो, समझ समझना भी एक समझ है।',
      ipa: '/sə.məd͡ʒʱ sə.məd͡ʒʱ keː sə.məd͡ʒʱ koː sə.məd͡ʒʱ.oː/',
      romanization: 'Samajh samajh ke samajh ko samjho, samajh samajhna bhi ek samajh hai.',
      meaning: 'Understand understanding with understanding; understanding understanding is itself understanding.',
      focusSound: 'Aspirated Retroflex Jh (झ /d͡ʒʱ/)',
      difficulty: 'Intermediate',
      tip: 'Release a gentle puff of warm air from deep in the chest when voicing झ (jh).'
    },
    {
      phrase: 'खड़क सिंह के खड़कने से खड़कती हैं खिड़कियां।',
      ipa: '/kʰə.ɽək sɪŋɡʱ keː kʰə.ɽək.neː seː kʰə.ɽək.tiː hɛ̃ː kʰɪɽ.ki.jɑ̃ː/',
      romanization: 'Khadak Singh ke khadakne se khadakti hain khidkiyan.',
      meaning: 'By the rattling of Khadak Singh, windows rattle.',
      focusSound: 'Aspirated Kh (ख /kʰ/) and Flapped R (ड़ /ɽ/)',
      difficulty: 'Master',
      tip: 'Curl the tip of the tongue back and flap it forward against the roof of the mouth for ड़.'
    }
  ],
  ja: [
    {
      phrase: '東京特許許可局局長。',
      ipa: '/toː.kʲoː tok̚.kʲo kʲo.ka.kʲɯ.kɯ kʲo.kɯ.t͡ɕoː/',
      romanization: 'Tōkyō tokkyo kyokakyoku kyokuchō.',
      meaning: 'Tokyo Patent Licensing Bureau Director.',
      focusSound: 'Palatalized K (ky /kʲ/) & Geminates',
      difficulty: 'Intermediate',
      tip: 'Pronounce double consonants (kk) with a distinct glottal pause.'
    },
    {
      phrase: '生麦、生米、生卵。',
      ipa: '/na.ma.mɯ.ɡʲi na.ma.ɡo.me na.ma.ta.ma.ɡo/',
      romanization: 'Nama mugi, nama gome, nama tamago.',
      meaning: 'Raw wheat, raw rice, raw egg.',
      focusSound: 'Rhythm (Mora timing)',
      difficulty: 'Beginner',
      tip: 'Give each kana mora an exactly equal beat of time.'
    }
  ],
  de: [
    {
      phrase: 'Fischers Fritze fischt frische Fische, frische Fische fischt Fischers Fritze.',
      ipa: '/ˈfɪʃɐs ˈfʁɪtsə fɪʃt ˈfʁɪʃə ˈfɪʃə/',
      meaning: "Fisherman Fritz fishes fresh fish; fresh fish fishes Fisherman's Fritz.",
      focusSound: 'German Sch (/ʃ/) & Short /ɪ/',
      difficulty: 'Intermediate',
      tip: 'Keep the vowels crisp and clipped, avoid rounding your lips on /ɪ/.'
    },
    {
      phrase: 'Zehn zahme Ziegen zogen zehn Zentner Zucker zum Zoo.',
      ipa: '/tseːn ˈtsaː.mə ˈtsiː.ɡən ˈtsoː.ɡən tseːn ˈtsɛnt.nɐ ˈtsʊk.ɐ tsʊm tsoː/',
      meaning: 'Ten tame goats pulled ten hundredweight of sugar to the zoo.',
      focusSound: 'Affricate Z (/ts/)',
      difficulty: 'Master',
      tip: 'Pronounce every "z" like "ts" in "cats", explosive and crisp.'
    }
  ],
  zh: [
    {
      phrase: '妈妈骑马，马慢，妈妈骂马。',
      ipa: '/mā.ma qí mǎ, mǎ màn, mā.ma mà mǎ/',
      romanization: 'Māma qí mǎ, mǎ màn, māma mà mǎ.',
      meaning: 'Mother rides a horse; the horse is slow; mother scolds the horse.',
      focusSound: 'Four Tones (High 1st, Rising 2nd, Dipping 3rd, Falling 4th)',
      difficulty: 'Master',
      tip: 'Tone 1: flat & singing high. Tone 2: questioning rise. Tone 3: deep valley dip. Tone 4: sharp karate chop fall.'
    }
  ],
  ar: [
    {
      phrase: 'خيط حرير على حيط خليل.',
      ipa: '/xajtˤ ħa.riːr ʕa.laː ħajtˤ xa.liːl/',
      romanization: 'Khayt hareer ala hayt Khaleel.',
      meaning: 'A silk thread on Khalil’s wall.',
      focusSound: 'Pharyngeal Ḥ (ح) vs Velar Kh (خ)',
      difficulty: 'Master',
      tip: 'Ḥ (ح) is an open warm sigh from the throat; Kh (خ) is a gentle scratchy friction at the uvula.'
    }
  ],
  ru: [
    {
      phrase: 'Ехал Грека через реку, видит Грека — в реке рак.',
      ipa: '/ˈjɛ.xəl ˈɡrʲɛ.kə ˈt͡ɕɛ.rʲɪz ˈrʲe.kʊ ˈvʲi.dʲɪt ˈɡrʲɛ.kə v‿rʲɪˈkʲe rak/',
      romanization: 'Yekhal Greka cherez reku, vidit Greka — v reke rak.',
      meaning: 'Greka was riding across the river, Greka sees a crayfish in the river.',
      focusSound: 'Soft Palatalized R’ (рь) vs Hard R (р)',
      difficulty: 'Intermediate',
      tip: 'Arch the middle of your tongue toward the hard palate when pronouncing soft palatalized consonants.'
    }
  ]
};

