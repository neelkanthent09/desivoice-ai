```react 
import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  Volume2,
  Sliders,
  Sparkles,
  Play,
  Square,
  Download,
  Upload,
  CheckCircle2,
  Trash2,
  RefreshCw,
  Wand2,
  Music,
  UserCheck,
  Radio,
  Smartphone,
  Info,
  Plus,
  Loader2,
  Globe,
  FileAudio,
  RotateCcw,
  Settings,
  KeyRound,
  Check,
  Lock,
  Crown,
  ShieldCheck,
  X,
  AlertTriangle,
  Users,
  FileText,
  Mail,
  Shield
} from 'lucide-react';

// --- RAZORPAY PAYMENT GATEWAY CONFIG ---
const RAZORPAY_KEY_ID =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_RAZORPAY_KEY_ID) ||
  '';
const SUPPORT_EMAIL = 'support@desivoiceai.com';
const OFFICIAL_DOMAIN = 'https://desivoiceai.com';

// --- FIREBASE GOOGLE LOGIN & FIRESTORE CONFIG ---
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC6-qGTiCSop_h5C4kW0tjTRBP1kJwuExY",
  authDomain: "desivoice-ai.firebaseapp.com",
  projectId: "desivoice-ai",
  storageBucket: "desivoice-ai.firebasestorage.app",
  messagingSenderId: "61601044377",
  appId: "1:61601044377:web:c6dff4ffe857df2f646508"
};

// --- LAUNCH MONETIZATION, MINUTE SAFETY GUARD & ADMIN CONFIG ---
const ADMIN_SECRET_PIN = '1407';
const FREE_TRIAL_MINUTES = 2.0;
const FREE_ALLOWED_ACCENTS = ['hindi', 'haryanvi', 'indian_english'];

const PRICING_PLANS = [
  {
    id: 'weekly',
    badge: '7-DAY PASS',
    nameHi: '🔥 वीकली ट्रायल पास',
    nameEn: '🔥 Weekly Starter Pass',
    minsMonthly: 15,
    minsYearly: 15,
    priceMonthly: 99,
    priceYearly: 99,
    periodMonthlyHi: '/ हफ़्ता',
    periodMonthlyEn: '/ week',
    descHi: '15 मिनट ऑडियो • सभी 32 भाषाएं व बोलियाँ + 160 वॉइस मॉडल + 320kbps MP3',
    descEn: '15 Min Audio • All 32 Languages & Dialects + 160 Voices + 320kbps MP3',
    weeklyOnly: true
  },
  {
    id: 'starter',
    badge: 'BESTSELLER',
    popular: true,
    nameHi: '⭐ स्टार्टर प्लान (Starter)',
    nameEn: '⭐ Starter Creator Plan',
    minsMonthly: 35,
    minsYearly: 420,
    priceMonthly: 199,
    priceYearly: 1999,
    periodMonthlyHi: '/ माह',
    periodMonthlyEn: '/ mo',
    descHi: '35 मिनट/माह (ElevenLabs के ₹690 से 3.5 गुना सस्ता!) + सभी 160 आवाज़ें',
    descEn: '35 Min/mo (Beats ₹690 plan!) • All 160 Voices + 320kbps MP3'
  },
  {
    id: 'creator',
    badge: 'YOUTUBER PRO',
    nameHi: '🚀 क्रिएटर PRO प्लान',
    nameEn: '🚀 Creator PRO Plan',
    minsMonthly: 100,
    minsYearly: 1200,
    priceMonthly: 499,
    priceYearly: 4999,
    periodMonthlyHi: '/ माह',
    periodMonthlyEn: '/ mo',
    descHi: '100 मिनट/माह (6-7 लंबी कहानियाँ) + AI वॉइस क्लोन + कमर्शियल राइट्स',
    descEn: '100 Min/mo • AI Voice Cloning + Commercial YouTube Rights'
  },
  {
    id: 'studio',
    badge: 'STUDIO MAX',
    nameHi: '👑 स्टूडियो MAX प्लान',
    nameEn: '👑 Studio MAX Plan',
    minsMonthly: 250,
    minsYearly: 3000,
    priceMonthly: 999,
    priceYearly: 9999,
    periodMonthlyHi: '/ माह',
    periodMonthlyEn: '/ mo',
    descHi: '250 मिनट/माह (4+ घंटे ऑडियो) + अनलिमिटेड वॉइस क्लोन + सुपरफास्ट स्पीड',
    descEn: '250 Min/mo (4+ Hrs) • Unlimited Clones + Priority Speed'
  }
];

const DEFAULT_DEMO_CLONE = {
  id: 'clone-demo',
  name: 'My Cloned Voice (Demo)',
  baseLang: 'hi-IN',
  accentStyle: 'hindi',
  voiceName: 'Charon',
  f0Hz: 126,
  toneLabel: 'Warm Narrator (126 Hz)',
  customStyle:
    'Speak in a rich, warm, cinematic Indian male storytelling voice with smooth natural pauses',
  pitch: 0.98,
  rate: 1.0,
  warmth: 6,
  clarity: 5,
  createdAt: 'Pre-installed'
};

// Keep only valid JSON metadata for cloned voices and always include demo once
function mergeClonedVoicesList(cloudList = [], localList = []) {
  const seen = new Set();
  const merged = [];
  const pushClean = (item) => {
    if (!item || typeof item !== 'object' || !item.id || seen.has(item.id)) return;
    seen.add(item.id);
    merged.push({
      id: String(item.id),
      name: String(item.name || 'My Cloned Voice'),
      baseLang: String(item.baseLang || 'hi-IN'),
      accentStyle: String(item.accentStyle || 'hindi'),
      voiceName: String(item.voiceName || 'Charon'),
      f0Hz: Number(item.f0Hz || 130),
      toneLabel: String(item.toneLabel || 'Custom Clone'),
      customStyle: String(item.customStyle || ''),
      pitch: Number(item.pitch || 1.0),
      rate: Number(item.rate || 1.0),
      warmth: Number(item.warmth ?? 6),
      clarity: Number(item.clarity ?? 5),
      createdAt: String(item.createdAt || '')
    });
  };
  (Array.isArray(localList) ? localList : []).forEach((v) => {
    if (v?.id !== 'clone-demo') pushClean(v);
  });
  (Array.isArray(cloudList) ? cloudList : []).forEach((v) => {
    if (v?.id !== 'clone-demo') pushClean(v);
  });
  pushClean(DEFAULT_DEMO_CLONE);
  return merged;
}

const VOICE_ARTIST_MODELS = [
  {
    id: 'm1_kabir',
    gender: 'male',
    shortNameHi: 'कबीर',
    shortNameEn: 'Kabir',
    nameHi: 'कबीर (Kabir)',
    nameEn: 'Kabir • Story King',
    tagHi: 'Male 1 • किस्से-कहानियाँ',
    tagEn: 'Male 1 • Deep Story',
    geminiVoice: 'Charon',
    pitchMod: 1.0,
    warmth: 4,
    clarity: 3,
    avatarBg: 'from-amber-500 to-orange-600',
    descHi: 'गहरी, सिनेमाई और डॉक्यूमेंट्री YouTube कहानी आवाज़',
    descEn: 'Deep, cinematic & documentary YouTube storyteller',
    personaPrompt:
      'Deliver as Kabir, a deep, warm, cinematic Indian male master documentary storyteller with rich emotion and natural dramatic pauses'
  },
  {
    id: 'm2_rudra',
    gender: 'male',
    shortNameHi: 'रुद्र',
    shortNameEn: 'Rudra',
    nameHi: 'रुद्र (Rudra)',
    nameEn: 'Rudra • Heavy Bass',
    tagHi: 'Male 2 • दबंग भारी बेस',
    tagEn: 'Male 2 • Heavy Bass',
    geminiVoice: 'Algenib',
    pitchMod: 0.95,
    warmth: 7,
    clarity: 3,
    avatarBg: 'from-rose-500 to-red-600',
    descHi: 'दमदार भारी बेस — इतिहास, मोटिवेशन और देसी स्वैग के लिए',
    descEn: 'Heavy chest-bass authoritative voice for motivation & history',
    personaPrompt:
      'Deliver as Rudra, a bold, heavy-bass, authoritative Indian male narrator with strong chest resonance and heroic weight'
  },
  {
    id: 'm3_aarav',
    gender: 'male',
    shortNameHi: 'आरव',
    shortNameEn: 'Aarav',
    nameHi: 'आरव (Aarav)',
    nameEn: 'Aarav • Reels & Vlog',
    tagHi: 'Male 3 • जोशीला शॉर्ट्स',
    tagEn: 'Male 3 • Energetic Reels',
    geminiVoice: 'Puck',
    pitchMod: 1.02,
    warmth: 2,
    clarity: 6,
    avatarBg: 'from-sky-500 to-indigo-600',
    descHi: 'तेज़, क्रिस्प और जोशीली आवाज़ — Reels, Shorts व फैक्ट्स के लिए',
    descEn: 'Crisp, energetic & modern male voice for Reels, Shorts & Facts',
    personaPrompt:
      'Deliver as Aarav, a crisp, energetic, youthful Indian male creator voice perfect for fast-paced Reels, Shorts and science facts'
  },
  {
    id: 'f1_meera',
    gender: 'female',
    shortNameHi: 'मीरा',
    shortNameEn: 'Meera',
    nameHi: 'मीरा (Meera)',
    nameEn: 'Meera • Soulful Kahani',
    tagHi: 'Female 1 • मधुर कहानीकार',
    tagEn: 'Female 1 • Warm Story',
    geminiVoice: 'Aoede',
    pitchMod: 1.0,
    warmth: 4,
    clarity: 5,
    avatarBg: 'from-emerald-500 to-teal-600',
    descHi: 'मधुर, इमोशनल और सुकून भरी महिला कहानीकार आवाज़',
    descEn: 'Warm, soulful & expressive female storytelling narrator',
    personaPrompt:
      'Deliver as Meera, a warm, soulful, graceful Indian female storyteller with emotional depth and gentle natural pauses'
  },
  {
    id: 'f2_kavya',
    gender: 'female',
    shortNameHi: 'काव्या',
    shortNameEn: 'Kavya',
    nameHi: 'काव्या (Kavya)',
    nameEn: 'Kavya • Crisp Anchor',
    tagHi: 'Female 2 • न्यूज़ व रील्स',
    tagEn: 'Female 2 • Crisp Podcast',
    geminiVoice: 'Kore',
    pitchMod: 1.02,
    warmth: 2,
    clarity: 7,
    avatarBg: 'from-purple-500 to-pink-600',
    descHi: 'साफ़, मॉडर्न और प्रोफेशनल — पॉडकास्ट, न्यूज़ व रील्स के लिए',
    descEn: 'Clear, modern & confident female anchor for Reels & Podcasts',
    personaPrompt:
      'Deliver as Kavya, a clear, bright, confident modern Indian female podcast and news presenter with studio clarity'
  }
];

function getCharacterRegionalGreeting(accentId, artist) {
  const nHi = artist.shortNameHi;
  const nEn = artist.shortNameEn;
  const isFemale = artist.gender === 'female';

  switch (accentId) {
    case 'haryanvi':
      return isFemale
        ? "राम राम जी सारया ने! मैं सूं " + nHi + ", देसी वॉइस एआई में थारा घणा स्वागत सै। बताओ आज कोनसी कहानी सुणाऊँ?"
        : "राम राम भाई सारया ने! मैं सूं " + nHi + ", देसी वॉइस एआई में थारा स्वागत सै। बताओ आज के बुलवाणा सै?";
    case 'rajasthani':
      return "खम्मा घणी सा! मैं हूँ " + nHi + ", देसी वॉइस एआई में आपरो घणो-घणो स्वागत है सा। पधारो म्हारे वॉइस स्टूडियो में!";
    case 'punjabi':
      return "ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਜੀ! ਮੈਂ ਹਾਂ " + nHi + ", ਦੇਸੀ ਵੌਇਸ ਏਆਈ ਵਿੱਚ ਤੁਹਾਡਾ ਬਹੁਤ-ਬਹੁਤ ਸਵਾਗਤ ਹੈ ਜੀ!";
    case 'bhojpuri':
      return "प्रणाम रउवा सबन के! हम हईं " + nHi + ", देसी वॉइस एआई में रउवा सब के दिल से स्वागत बा!";
    case 'urdu':
      return "आदाब दोस्तों! मैं हूँ " + nHi + ", देसी वॉइस एआई की दास्तानगोई दुनिया में आपका ख़ैर-मक़दम है।";
    case 'kashmiri':
      return isFemale
        ? "अस्सलामु अलैकुम! ब छस " + nHi + ", देसी वॉइस एआई मंज छु तुहुन्द खैर मकदम!"
        : "अस्सलामु अलैकुम! ब छुस " + nHi + ", देसी वॉइस एआई मंज छु तुहुन्द खैर मकदम!";
    case 'pahadi':
      return "जय देवा जी! मैं हाँ " + nHi + ", देसी वॉइस एआई च तुंदा बड़ा-बड़ा स्वागत ऐ!";
    case 'marathi':
      return "नमस्कार मंडळी! मी आहे " + nHi + ", देसी व्हॉइस एआय मध्ये तुमचं मनापासून स्वागत आहे!";
    case 'gujarati':
      return "કેમ છો મિત્રો! હું છું " + nEn + ", દેસી વોઇસ એઆઈ સ્ટુડિયોમાં આપ સૌનું હાર્દિક સ્વાગત છે!";
    case 'bengali':
      return "নমস্কার বন্ধুরা! আমি " + nEn + ", দেশি ভয়েস এআই স্টুডিওতে আপনাদের সবাইকে স্বাগতম!";
    case 'odia':
      return "ନମସ୍କାର ବନ୍ଧୁଗଣ! ମୁଁ ହେଉଛି " + nEn + ", ଦେଶୀ ଭଏସ୍ ଏଆଇ କୁ ଆପଣଙ୍କୁ ସ୍ୱାଗତ!";
    case 'assamese':
      return "নমস্কাৰ বন্ধুসকল! মই " + nEn + ", দেচী ভইচ এআই ষ্টুডিঅ’লৈ আপোনালোকক স্বাগতম জনাইছোঁ!";
    case 'tamil':
      return "வணக்கம் நண்பர்களே! நான் தான் " + nEn + ", தேசி வாய்ஸ் ஏஐ ஸ்டுடியோவிற்கு உங்களை அன்புடன் வரவேற்கிறேன்!";
    case 'telugu':
      return "నమస్కారం మిత్రులారా! నేను మీ " + nEn + ", దేశీ వాయిస్ ఏఐ స్టూడియోకి మీకు స్వాగతం!";
    case 'kannada':
      return "ನಮಸ್ಕಾರ ಸ್ನೇಹಿತರೇ! ನಾನು " + nEn + ", ದೇಸಿ ವಾಯ್ಸ್ ಎಐ ಸ್ಟುಡಿಯೋಗೆ ನಿಮಗೆ ಆತ್ಮೀಯ ಸ್ವಾಗತ!";
    case 'malayalam':
      return "നമസ്കാരം സുഹൃത്തുക്കളെ! ഞാൻ " + nEn + " ആണ്, ദേശി വോയ്സ് എഐ സ്റ്റുഡിയോയിലേക്ക് നിങ്ങൾക്ക് സ്വാഗതം!";
    case 'indian_english':
      return "Hello and Namaste! I am " + nEn + ", welcome to DesiVoice AI Studio. Let us bring your story to life!";
    case 'garhwali':
      return "पैलाग दगड़ियों! मैं छौं " + nHi + ", देसी वॉइस एआई में तुमर बहुत-बहुत स्वागत छ! आज हम एक मजेदार पहाड़ी किस्सा सुणाणु छौं।";
    case 'kumauni':
      return "पैलाग दाज्यू! मैं छौं " + nHi + ", देसी वॉइस एआई में तुमर स्वागत छ! आज हमार पहाड़ की एक मीठी बात सुणौ।";
    case 'himachali':
      return "राम-राम जी! मैं हाँ " + nHi + ", हिमाचल री प्यारी बोली च तुंदा बड़ा स्वागत ऐ!";
    case 'gurjari':
      return "रोम-रोम भाई! मैं हूँ " + nHi + ", कहाँ जारो है अर क्या कर रो है? अपणे गाम की इस देसी गुर्जरी बोली में थारो घणो स्वागत है!";
    case 'awadhi':
      return "राम-राम भैया! हम हन " + nHi + ", अवधी की मीठी बोली में रउवा सबन का बहुत-बहुत स्वागत बा!";
    case 'braj':
      return "राधे-राधे भैया! मैं हूँ " + nHi + ", ब्रज की प्यारी सी बोली में थारो घणो स्वागत है!";
    case 'bundeli':
      return "राम-राम दद्दा! मैं हौं " + nHi + ", बुंदेली की दमदार बोली में आपको घणौ स्वागत है!";
    case 'bagheli':
      return "प्रणाम भैया! हम अही " + nHi + ", बघेली बोली मा तुहार बहुत-बहुत स्वागत हवै!";
    case 'malwi':
      return "जय श्री महाकाल! मैं हूँ " + nHi + ", मालवा की मीठी बोली में थांको घणो स्वागत छे!";
    case 'nimadi':
      return "राम-राम दादा! मैं हूँ " + nHi + ", निमाड़ की प्यारी बोली में थांको स्वागत छे!";
    case 'mewati':
      return "राम-राम भाई! मैं हूँ " + nHi + ", मेवाती बोली में थारो घणो स्वागत है!";
    case 'chhattisgarhi':
      return "जय जोहार संगवारी! मैं हंव " + nHi + ", छत्तीसगढ़ी बोली म तुंहर बहुत-बहुत स्वागत हे!";
    case 'maithili':
      return "प्रणाम! हम छी " + nHi + ", मिथिला केर मीठ बोली मैथिली मे अहाँक हार्दिक स्वागत अछि!";
    case 'magahi':
      return "का हाल हौ भाई! हम हियो " + nHi + ", मगही बोली में तोहरा सब के बहुत-बहुत स्वागत हइ!";
    case 'hindi':
    default:
      return isFemale
        ? "नमस्ते! मैं हूँ " + nHi + ", देसी वॉइस एआई में आपका स्वागत है। आइए, आपकी कहानी को एक मधुर और जीवंत आवाज़ देते हैं।"
        : "नमस्ते! मैं हूँ " + nHi + ", देसी वॉइस एआई में आपका स्वागत है। आइए, आपकी कहानी को एक दमदार आवाज़ देते हैं।";
  }
}

function extractCleanApiKeys(rawInput = '') {
  return [
    ...new Set(
      (rawInput || '')
        .split(/[\s,;]+/)
        .map((k) => k.trim().replace(/^["']+|["']+$/g, ''))
        .filter((k) => k.length >= 16)
    )
  ];
}

const UI_LANGUAGES = [
  { id: 'hi', name: 'हिंदी', sub: 'Hindi' },
  { id: 'en', name: 'English', sub: 'English UI' },
  { id: 'hr', name: 'हरियाणवी', sub: 'Desi Haryanvi' },
  { id: 'pa', name: 'ਪੰਜਾਬੀ', sub: 'Punjabi' },
  { id: 'mr', name: 'मराठी', sub: 'Marathi' },
  { id: 'gu', name: 'ગુજરાતી', sub: 'Gujarati' },
  { id: 'bn', name: 'বাংলা', sub: 'Bengali' },
  { id: 'ta', name: 'தமிழ்', sub: 'Tamil' },
  { id: 'te', name: 'తెలుగు', sub: 'Telugu' },
  { id: 'ml', name: 'മലയാളം', sub: 'Malayalam' }
];

const BASE_EN = {
  subtitle: '32 Languages & Dialects • 160 Voices • 320kbps HD',
  freeBadge: 'FREE',
  minsLeft: 'min left • PRO',
  step1: '1. Choose Language / Regional Dialect (32)',
  voiceModelTitle: '2. Choose Voice Artist & Tap ▶ Sample',
  previewBtn: 'Sample',
  previewStop: 'Stop',
  clonedSavedLabel: 'Your Custom Cloned Voices (Cloud Saved):',
  step2: '3. Paste Script or Full YouTube Story',
  placeholder: 'Type or paste text or a long YouTube story in any Indian language...',
  chars: 'chars',
  partsFast: 'parts (Smooth Join)',
  clear: 'Clear',
  sample: 'Load Sample',
  dialectTitle: 'Auto Regional Dialect Touch',
  dialectSub: 'Keep OFF for clean stories, turn ON for local desi slang',
  pitch: 'Fine Pitch',
  speed: 'Voice Speed',
  speakNow: 'Generate & Speak Now',
  makeFullStory: 'Generate Full Story',
  stopSpeak: 'Stop Playing',
  playAgain: 'Replay',
  saveWav: 'Save WAV',
  saveMp3: 'Save HD MP3',
  editVoice: 'Edit Audio',
  recordingPart: 'Generating Part',
  autoSaveNote: 'Smooth Cosine Crossfade + Auto-Save active',
  stopAndSave: 'Stop & Keep Saved',
  resumeReady: 'Parts saved safely! Tap Resume to continue:',
  tabTts: 'Speak (160)',
  tabClone: 'Voice Clone',
  tabEditor: 'Editor',
  tabSettings: 'Settings',
  cloneBannerTitle: 'AI Voice Sample Scanner 2.0 (Real Hz + EQ Clone)',
  cloneBannerDesc: 'Tap mic & speak clearly for 5–10 seconds or upload an audio clip. The engine measures your real vocal frequency (Hz), warmth & clarity to save a permanent cloud clone!',
  cloneStep1: '1. Choose Base Language / Accent for Clone:',
  cloneStep2: '2. Speak this sample line naturally into the mic (5–10 sec)',
  cloneRecordBtn: 'Record Voice Sample (10s)',
  cloneStopBtn: 'Done Speaking — Stop',
  cloneUploadBtn: 'Upload Audio',
  cloneScanning: 'Scanning vocal frequency (Hz) & bass...',
  clonePlaySample: 'Play Sample',
  cloneStep3: '3. Name Your Cloned Voice:',
  cloneNamePlaceholder: 'e.g. My YouTube Story Voice',
  cloneSaveBtn: 'Save Cloned Voice Permanently',
  editorTitle: 'Enhance & Edit Your Voice',
  editorLoaded: 'Loaded',
  editorRecordBtn: 'Record Live Voice',
  editorStopRecBtn: 'Stop Recording',
  editorOpenFile: 'Open Audio File',
  editorPresetsLabel: '1-Tap Studio Voice Enhancer Presets',
  editorMixerTitle: 'Manual Vocal Mixer (EQ & Pitch)',
  editorPitchLabel: 'Vocal Pitch & Speed',
  editorBassLabel: 'Bass Boost (Heavy Tone)',
  editorClarityLabel: 'HD Vocal Clarity',
  editorEchoLabel: 'Studio Echo / Reverb',
  editorCompLabel: 'Auto Leveler & Noise Balance',
  editorPlayBtn: 'Play Enhanced Audio',
  editorMp3Btn: 'Download 320k MP3',
  editorWavBtn: 'Download WAV',
  settingsTitle: 'App Settings & Interface Language',
  settingsDesc: 'Switch the app interface language, check Vercel server API keys, or add personal Gemini keys.',
  uiLangLabel: '1. Choose App Interface Language',
  serverCheckTitle: '2. Check Vercel Server API Keys Status',
  serverCheckBtn: 'Test Server API Keys Now',
  apiKeyLabel: '3. Extra Personal Gemini API Keys (Optional • Comma-separated)',
  apiKeyHint: 'Paste all 11-13 AQ... or AIza... keys separated by commas for zero-wait speed, or leave empty to use Vercel server keys.',
  chunkModeLabel: '4. Long Story Speed & Stability Mode',
  cacheResetBtn: 'Force Refresh App & Clear Old Cache',
  adminBoxTitle: 'Owner Admin VIP Mode (Unlimited Access)',
  adminPinPlaceholder: 'Enter 4-digit Admin PIN',
  adminActiveMsg: 'All 32 languages & dialects, 160 Voice Models & Unlimited Minutes unlocked.',
  adminTestFreeBtn: 'Test Free Mode',
  bottomTip: 'BHARAT 5.0: 32 Languages • 160 Voices • Cloud Firestore Safety + Cloned Voice Sync!'
};

const BASE_HI = {
  subtitle: '32 भाषाएं व बोलियाँ • 160 आवाज़ें • 320kbps HD',
  freeBadge: 'FREE',
  minsLeft: 'मिनट बचे • PRO लें',
  step1: '1. बोलने की भाषा / बोली चुनें (32 भाषाएं व बोलियाँ)',
  voiceModelTitle: '2. वॉइस आर्टिस्ट चुनें व ▶ सैंपल सुनें',
  previewBtn: 'आवाज़ सुनें',
  previewStop: 'रोकें',
  clonedSavedLabel: 'आपकी क्लोन की हुई आवाज़ें (Cloud Saved):',
  step2: '3. टेक्स्ट या पूरी YouTube कहानी पेस्ट करें',
  placeholder: 'यहाँ किसी भी भारतीय भाषा या देसी बोली में टेक्स्ट या लंबी YouTube कहानी पेस्ट करें...',
  chars: 'अक्षर',
  partsFast: 'स्मूद भाग (No-Cut)',
  clear: 'साफ़ करें',
  sample: 'सैंपल भरें',
  dialectTitle: 'ऑटो देसी तड़का (Dialect Touch)',
  dialectSub: 'हिंदी कहानी के लिए OFF रखें, ठेठ देसी रील्स के लिए ON करें',
  pitch: 'भारीपन (Pitch)',
  speed: 'रफ़्तार (Speed)',
  speakNow: 'आवाज़ में सुनें (Speak Now)',
  makeFullStory: 'पूरी कहानी बनाएं',
  stopSpeak: 'बोलना रोकें (Stop)',
  playAgain: 'फिर सुनें',
  saveWav: 'WAV सेव',
  saveMp3: 'HD MP3 सेव',
  editVoice: 'एडिट करें',
  recordingPart: 'रिकॉर्ड हो रहा है — भाग',
  autoSaveNote: '50ms स्मूद जोड़ + ऑटो-सेव चालू है',
  stopAndSave: 'रोकें व सेव रखें',
  resumeReady: 'भाग सुरक्षित सेव हैं! आगे जोड़ने के लिए Resume दबाएं:',
  tabTts: 'बोलो (160)',
  tabClone: 'वॉइस क्लोन',
  tabEditor: 'एडिटर',
  tabSettings: 'सेटिंग्स',
  cloneBannerTitle: 'AI वॉइस सैंपल स्कैनर 2.0 (Real Hz + EQ Clone)',
  cloneBannerDesc: 'माइक दबाकर 5 से 10 सेकंड तक साफ़ आवाज़ में बोलें या रिकॉर्डिंग अपलोड करें। नया इंजन आपकी असली फ्रीक्वेंसी (Hz), बेस और क्लैरिटी नापकर क्लाउड में परमानेंट क्लोन सेव करेगा!',
  cloneStep1: '1. क्लोन आवाज़ की भाषा / लहजा चुनें:',
  cloneStep2: '2. माइक में यह सैंपल लाइन आराम से बोलें (5–10 सेकंड)',
  cloneRecordBtn: 'सैंपल रिकॉर्ड करें (10s)',
  cloneStopBtn: 'पूरा बोला — रोकें',
  cloneUploadBtn: 'सैंपल अपलोड',
  cloneScanning: 'आवाज़ की फ्रीक्वेंसी (Hz) और बेस स्कैन हो रहा है...',
  clonePlaySample: 'सैंपल सुनें',
  cloneStep3: '3. क्लोन आवाज़ का नाम रखें:',
  cloneNamePlaceholder: 'जैसे: मेरी यूट्यूब स्टोरी आवाज़',
  cloneSaveBtn: 'क्लोन आवाज़ परमानेंट सेव करें',
  editorTitle: 'अपनी आवाज़ एडिट और बेहतर करें',
  editorLoaded: 'लोडेड ऑडियो',
  editorRecordBtn: 'अपनी आवाज़ रिकॉर्ड करें',
  editorStopRecBtn: 'रिकॉर्डिंग रोकें',
  editorOpenFile: 'ऑडियो फ़ाइल खोलें',
  editorPresetsLabel: '1-Tap स्टूडियो वॉइस प्रीसेट',
  editorMixerTitle: 'मैनुअल आवाज़ मिक्सर (EQ & Pitch)',
  editorPitchLabel: 'आवाज़ की पिच / टोन (Pitch & Speed)',
  editorBassLabel: 'आवाज़ में भारीपन (Bass Boost)',
  editorClarityLabel: 'साफ़ और क्रिस्प आवाज़ (HD Clarity)',
  editorEchoLabel: 'स्टूडियो गूंज (Studio Echo / Reverb)',
  editorCompLabel: 'ऑटो लेवलर और नॉइज़ बैलेंस (Compressor)',
  editorPlayBtn: 'एडिटेड आवाज़ सुनें',
  editorMp3Btn: '320k MP3 डाउनलोड',
  editorWavBtn: 'WAV डाउनलोड',
  settingsTitle: 'ऐप सेटिंग्स और भाषा (Settings)',
  settingsDesc: 'यहाँ से पूरी ऐप की भाषा बदलें, Vercel सर्वर की API Keys चेक करें या अपनी एक्स्ट्रा Keys जोड़ें।',
  uiLangLabel: '1. ऐप के बटन और मेनू की भाषा चुनें (App Language)',
  serverCheckTitle: '2. Vercel सर्वर की API Keys चेक करें',
  serverCheckBtn: 'सर्वर की सारी Keys अभी चेक करें',
  apiKeyLabel: '3. एक्स्ट्रा पर्सनल Gemini API Keys (Optional • कॉमा लगाकर)',
  apiKeyHint: 'खाली छोड़ने पर Vercel सर्वर की सारी Keys चलेंगी। सुपरफास्ट डायरेक्ट रोटेशन के लिए यहाँ अपनी सारी AQ... या AIza... Keys कॉमा लगाकर डाल सकते हैं।',
  chunkModeLabel: '4. लंबी कहानी (Long Story) इंजन स्पीड',
  cacheResetBtn: 'ऐप अपडेट / पुरानी Cache रीसेट करें',
  adminBoxTitle: 'ओनर Admin VIP मोड (Unlimited Access)',
  adminPinPlaceholder: '4-अंकों का Admin PIN डालें',
  adminActiveMsg: 'सभी 32 भाषाएं व बोलियाँ, 160 वॉइस मॉडल व अनलिमिटेड मिनट अनलॉक हैं।',
  adminTestFreeBtn: 'Free मोड टेस्ट करें',
  bottomTip: 'BHARAT 5.0: 32 भाषाएं व बोलियाँ • 160 आवाज़ें • Cloud Firestore सेफ्टी + वॉइस क्लोन सिंक!'
};

const UI_TEXT = {
  hi: BASE_HI,
  en: BASE_EN,
  hr: {
    ...BASE_HI,
    subtitle: '32 बोली • 160 धाकड़ आवाज़ • 320kbps HD',
    step1: '1. बोलण की बोली चुन ले (32 भाषा व बोली)',
    voiceModelTitle: '2. कलाकार चुन अर ▶ दबाके बोली सुण',
    previewBtn: 'बोली सुण',
    step2: '3. उरै पूरी कहानी या स्क्रिप्ट चेप दे',
    clear: 'मिटा दे',
    sample: 'सैंपल भर',
    speakNow: 'बुलवा के सुण (Speak)',
    makeFullStory: 'पूरी कहानी बणा',
    stopSpeak: 'चुप कर (Stop)',
    playAgain: 'फेर सुण',
    tabTts: 'बुलवाओ (160)',
    tabClone: 'आवाज़ नकल',
    tabEditor: 'मिक्सर',
    tabSettings: 'सेटिंग्स'
  },
  pa: { ...BASE_EN, step1: '1. ਬੋਲਣ ਵਾਲੀ ਭਾਸ਼ਾ ਚੁਣੋ (32)', voiceModelTitle: '2. AI ਵੌਇਸ ਮਾਡਲ ਚੁਣੋ ਤੇ ▶ ਸੈਂਪਲ ਸੁਣੋ', step2: '3. ਆਪਣੀ ਸਕ੍ਰਿਪਟ ਜਾਂ ਪੂਰੀ ਕਹਾਣੀ ਪੇਸਟ ਕਰੋ', speakNow: 'ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ', makeFullStory: 'ਪੂਰੀ ਕਹਾਣੀ ਬਣਾਓ', tabTts: 'ਬੋਲੋ (160)', tabClone: 'ਵੌਇਸ ਕਲੋਨ', tabEditor: 'ਐਡੀਟਰ', tabSettings: 'ਸੈਟਿੰਗਾਂ' },
  mr: { ...BASE_EN, step1: '1. बोलण्याची भाषा निवडा (32)', voiceModelTitle: '2. AI व्हॉइस कलाकार निवडा व ▶ ऐका', step2: '3. मजकूर किंवा संपूर्ण कथा पेस्ट करा', speakNow: 'आवाजात ऐका', makeFullStory: 'संपूर्ण कथा बनवा', tabTts: 'बोला (160)', tabClone: 'व्हॉइस क्लोन', tabEditor: 'एडिटर', tabSettings: 'सेटिंग्ज' },
  gu: { ...BASE_EN, step1: '1. બોલવાની ભાષા પસંદ કરો (32)', voiceModelTitle: '2. AI વોઇસ મોડલ પસંદ કરો અને ▶ સાંભળો', step2: '3. ટેક્સ્ટ અથવા આખી વાર્તા પેસ્ટ કરો', speakNow: 'અવાજમાં સાંભળો', makeFullStory: 'આખી વાર્તા બનાવો', tabTts: 'બોલો (160)', tabClone: 'વોઇસ ક્લોન', tabEditor: 'એડિટર', tabSettings: 'સેટિંગ્સ' },
  bn: { ...BASE_EN, step1: '1. ভাষা নির্বাচন করুন (32)', voiceModelTitle: '2. AI ভয়েস মডেল নির্বাচন করুন ও ▶ শুনুন', step2: '3. টেক্সট বা সম্পূর্ণ গল্প পেস্ট করুন', speakNow: 'ভয়েস শুনুন', makeFullStory: 'সম্পূর্ণ গল্প তৈরি করুন', tabTts: 'ভয়েস (160)', tabClone: 'ভয়েস ক্লোন', tabEditor: 'এডিটর', tabSettings: 'সেটিংস' },
  ta: { ...BASE_EN, step1: '1. பேசும் மொழியைத் தேர்ந்தெடுக்கவும் (32)', voiceModelTitle: '2. AI குரல் மாதிரியைத் தேர்ந்தெடுத்து ▶ கேளுங்கள்', step2: '3. உரை அல்லது முழு கதையை ஒட்டவும்', speakNow: 'குரலில் கேளுங்கள்', makeFullStory: 'முழு கதையை உருவாக்கு', tabTts: 'பேசு (160)', tabClone: 'குரல் குளோன்', tabEditor: 'எடிட்டர்', tabSettings: 'அமைப்புகள்' },
  te: { ...BASE_EN, step1: '1. మాట్లాడే భాషను ఎంచుకోండి (32)', voiceModelTitle: '2. AI వాయిస్ మోడల్ ఎంచుకొని ▶ వినండి', step2: '3. టెక్స్ట్ లేదా పూర్తి కథను పేస్ట్ చేయండి', speakNow: 'వాయిస్ వినండి', makeFullStory: 'పూర్తి కథను రూపొందించండి', tabTts: 'మాట్లాడు (160)', tabClone: 'వాయిస్ క్లోన్', tabEditor: 'ఎడిటర్', tabSettings: 'సెట్టింగ్స్' },
  ml: { ...BASE_EN, step1: '1. സംസാരിക്കുന്ന ഭാഷ തിരഞ്ഞെടുക്കുക (32)', voiceModelTitle: '2. AI വോയ്സ് മോഡൽ തിരഞ്ഞെടുത്ത് ▶ കേൾക്കുക', step2: '3. ടെക്സ്റ്റ് അല്ലെങ്കിൽ മുഴുവൻ കഥയും പേസ്റ്റ് ചെയ്യുക', speakNow: 'ശബ്ദത്തിൽ കേൾക്കുക', makeFullStory: 'മുഴുവൻ കഥയും നിർമ്മിക്കുക', tabTts: 'സംസാരിക്കൂ', tabClone: 'വോയ്സ് ക്ലോൺ', tabEditor: 'എഡിറ്റർ', tabSettings: 'സെറ്റിംഗ്സ്' }
};

function preprocessScriptForNaturalSpeech(text) {
  return (text || '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/([।॥])\s*/g, '$1  ')
    .replace(/[ \t]{3,}/g, '  ')
    .trim();
}

function splitStoryIntoSmartChunks(rawText, maxChunkLength = 850) {
  const cleaned = preprocessScriptForNaturalSpeech(rawText);
  if (!cleaned) return [];

  const paragraphs = cleaned
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const chunks = [];

  paragraphs.forEach((para, pIdx) => {
    const isLastPara = pIdx === paragraphs.length - 1;
    const rawSentences = para
      .replace(/([।॥!?])\s+/g, '$1\n')
      .replace(/(\.)(\s+)(?=[A-Z\u0900-\u0DFF"“'])/g, '$1\n')
      .split(/\n+/);

    let current = '';

    for (const s of rawSentences) {
      const sentence = s.trim();
      if (!sentence) continue;

      if (sentence.length > maxChunkLength) {
        if (current) {
          chunks.push({ text: current.trim(), pauseAfterSec: 0.42 });
          current = '';
        }
        const clauses = sentence.replace(/([,;—–])\s+/g, '$1\n').split(/\n+/);
        let clauseBuf = '';
        for (const cl of clauses) {
          if ((clauseBuf + ' ' + cl).trim().length > maxChunkLength) {
            if (clauseBuf) chunks.push({ text: clauseBuf.trim(), pauseAfterSec: 0.34 });
            clauseBuf = cl;
          } else {
            clauseBuf = (clauseBuf + ' ' + cl).trim();
          }
        }
        if (clauseBuf) current = clauseBuf;
      } else if ((current + '  ' + sentence).trim().length > maxChunkLength) {
        if (current) {
          chunks.push({ text: current.trim(), pauseAfterSec: 0.42 });
        }
        current = sentence;
      } else {
        current = current ? `${current}  ${sentence}` : sentence;
      }
    }

    if (current.trim()) {
      chunks.push({
        text: current.trim(),
        pauseAfterSec: isLastPara ? 0.25 : 1.25
      });
    }
  });

  return chunks;
}

function smoothPrepareSingleBuffer(buf, audioCtx) {
  const sr = buf.sampleRate;
  const data = buf.getChannelData(0);
  const len = data.length;
  if (len < sr * 0.15) return buf;

  const threshold = 0.0022;
  const padSamples = Math.floor(sr * 0.045);

  let start = 0;
  while (start < len - 1 && Math.abs(data[start]) < threshold) start++;
  start = Math.max(0, start - padSamples);

  let end = len - 1;
  while (end > start && Math.abs(data[end]) < threshold) end--;
  end = Math.min(len, end + padSamples + Math.floor(sr * 0.03));

  const trimmedLen = Math.max(1, end - start);
  const out = audioCtx.createBuffer(1, trimmedLen, sr);
  const outData = out.getChannelData(0);
  for (let i = 0; i < trimmedLen; i++) {
    outData[i] = data[start + i];
  }

  const fadeInSamples = Math.min(Math.floor(sr * 0.045), Math.floor(trimmedLen / 4));
  const fadeOutSamples = Math.min(Math.floor(sr * 0.055), Math.floor(trimmedLen / 4));

  for (let i = 0; i < fadeInSamples; i++) {
    const gain = 0.5 * (1 - Math.cos((Math.PI * i) / fadeInSamples));
    outData[i] *= gain;
  }
  for (let i = 0; i < fadeOutSamples; i++) {
    const gain = 0.5 * (1 - Math.cos((Math.PI * i) / fadeOutSamples));
    outData[trimmedLen - 1 - i] *= gain;
  }

  return out;
}

function mergeAudioBuffersSmooth(buffers, chunkMetaList, audioCtx) {
  if (!buffers || buffers.length === 0) return null;
  const prepared = buffers.map((b) => smoothPrepareSingleBuffer(b, audioCtx));
  if (prepared.length === 1) return prepared[0];

  const sampleRate = prepared[0].sampleRate;
  const pausesInSamples = prepared.map((_, idx) => {
    if (idx >= prepared.length - 1) return 0;
    const sec = chunkMetaList?.[idx]?.pauseAfterSec ?? 0.42;
    return Math.floor(sampleRate * sec);
  });

  const totalLength =
    prepared.reduce((acc, b) => acc + b.length, 0) +
    pausesInSamples.reduce((acc, p) => acc + p, 0);

  const merged = audioCtx.createBuffer(1, totalLength, sampleRate);
  const outputData = merged.getChannelData(0);

  let offset = 0;
  prepared.forEach((buf, idx) => {
    outputData.set(buf.getChannelData(0), offset);
    offset += buf.length;
    if (idx < prepared.length - 1) {
      offset += pausesInSamples[idx];
    }
  });

  return merged;
}

function base64Pcm16ToAudioBuffer(base64Data, sampleRate, audioCtx) {
  const binaryString = window.atob(base64Data);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const pcm16 = new Int16Array(bytes.buffer);
  const audioBuffer = audioCtx.createBuffer(1, pcm16.length, sampleRate);
  const channelData = audioBuffer.getChannelData(0);
  for (let i = 0; i < pcm16.length; i++) {
    channelData[i] = pcm16[i] / 32768.0;
  }
  return audioBuffer;
}

async function fetchGeminiNeuralTTS(
  promptText,
  voiceName = 'Charon',
  onCooldown,
  directUserKeysRaw = '',
  chunkIndex = 0
) {
  const directKeys = extractCleanApiKeys(directUserKeysRaw);

  if (directKeys.length > 0) {
    let lastDirectErr = 'API Error';
    for (let round = 0; round < 2; round++) {
      const startIdx = chunkIndex % directKeys.length;
      let sawRateLimit = false;

      for (let offset = 0; offset < directKeys.length; offset++) {
        const cleanKey = directKeys[(startIdx + offset) % directKeys.length];
        const directUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(cleanKey)}`;
        try {
          const res = await fetch(directUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: promptText }] }],
              generationConfig: {
                responseModalities: ['AUDIO'],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
              },
              model: 'gemini-2.5-flash-preview-tts'
            })
          });

          if (res.ok) {
            const result = await res.json();
            const part = result?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
            const audioData = part?.inlineData?.data;
            const mimeType = part?.inlineData?.mimeType || 'audio/L16;rate=24000';
            if (!audioData) continue;
            const rateMatch = mimeType.match(/rate=(\d+)/);
            return { audioData, sampleRate: rateMatch ? parseInt(rateMatch[1], 10) : 24000 };
          }

          const txt = await res.text();
          lastDirectErr = `HTTP ${res.status}: ${txt.slice(0, 120)}`;
          if (res.status === 429 || res.status >= 500) {
            sawRateLimit = true;
          }
          continue;
        } catch (e) {
          lastDirectErr = e.message;
          continue;
        }
      }

      if (sawRateLimit && round === 0) {
        for (let s = 15; s > 0; s--) {
          if (onCooldown) onCooldown(s);
          await new Promise((r) => setTimeout(r, 1000));
        }
        continue;
      }
      break;
    }
    throw new Error(`Personal API Keys Error: ${lastDirectErr}`);
  }

  let lastProdErr = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const rotatedIndex = chunkIndex + attempt * 3;
      const prodRes = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ promptText, voiceName, chunkIndex: rotatedIndex })
      });

      const prodData = await prodRes.json().catch(() => ({}));

      if (prodRes.ok && prodData?.audioData) {
        return {
          audioData: prodData.audioData,
          sampleRate: prodData.sampleRate || 24000
        };
      }

      const errMsg = prodData?.error || `HTTP ${prodRes.status}`;
      lastProdErr = new Error(errMsg);

      if (prodRes.status >= 500 && attempt < 2) {
        continue;
      }
      if (prodRes.status === 400 && errMsg.includes('generate text') && attempt < 2) {
        continue;
      }

      if (prodRes.status === 429 && attempt < 2) {
        for (let s = 16; s > 0; s--) {
          if (onCooldown) onCooldown(s);
          await new Promise((r) => setTimeout(r, 1000));
        }
        continue;
      }

      break;
    } catch (err) {
      lastProdErr = err;
      break;
    }
  }

  throw lastProdErr || new Error('TTS Server Request Failed');
}

function audioBufferToWav(buffer) {
  const numOfChan = buffer.numberOfChannels;
  const length = buffer.length * numOfChan * 2 + 44;
  const outBuffer = new ArrayBuffer(length);
  const view = new DataView(outBuffer);
  const channels = [];
  let sample = 0;
  let offset = 0;
  let pos = 0;

  const setUint16 = (data) => {
    view.setUint16(pos, data, true);
    pos += 2;
  };
  const setUint32 = (data) => {
    view.setUint32(pos, data, true);
    pos += 4;
  };

  setUint32(0x46464952);
  setUint32(length - 8);
  setUint32(0x45564157);
  setUint32(0x20746d66);
  setUint32(16);
  setUint16(1);
  setUint16(numOfChan);
  setUint32(buffer.sampleRate);
  setUint32(buffer.sampleRate * 2 * numOfChan);
  setUint16(numOfChan * 2);
  setUint16(16);
  setUint32(0x61746164);
  setUint32(length - pos - 4);

  for (let i = 0; i < buffer.numberOfChannels; i++) {
    channels.push(buffer.getChannelData(i));
  }

  while (pos < length) {
    for (let i = 0; i < numOfChan; i++) {
      sample = Math.max(-1, Math.min(1, channels[i][offset]));
      sample = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
      view.setInt16(pos, sample, true);
      pos += 2;
    }
    offset++;
  }

  return new Blob([outBuffer], { type: 'audio/wav' });
}

let lameLoaderPromise = null;
function loadLameJsEncoder() {
  if (typeof window !== 'undefined' && window.lamejs) {
    return Promise.resolve(window.lamejs);
  }
  if (lameLoaderPromise) return lameLoaderPromise;

  lameLoaderPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js';
    script.async = true;
    script.onload = () => {
      if (window.lamejs) resolve(window.lamejs);
      else {
        lameLoaderPromise = null;
        reject(new Error('MP3 encoder failed to load'));
      }
    };
    script.onerror = () => {
      lameLoaderPromise = null;
      reject(new Error('Check internet connection for MP3 encoder'));
    };
    document.head.appendChild(script);
  });

  return lameLoaderPromise;
}

async function audioBufferToMp3(buffer, kbps = 320) {
  const lame = await loadLameJsEncoder();
  const numChannels = Math.min(2, buffer.numberOfChannels);
  const sampleRate = buffer.sampleRate;
  const mp3encoder = new lame.Mp3Encoder(numChannels, sampleRate, kbps);

  const leftFloat = buffer.getChannelData(0);
  const rightFloat = numChannels > 1 ? buffer.getChannelData(1) : null;
  const totalSamples = leftFloat.length;

  const floatTo16Bit = (floatArr, start, end) => {
    const sliceLen = end - start;
    const int16 = new Int16Array(sliceLen);
    for (let i = 0; i < sliceLen; i++) {
      const s = Math.max(-1, Math.min(1, floatArr[start + i]));
      int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return int16;
  };

  const mp3Chunks = [];
  const blockSize = 1152 * 32;

  for (let i = 0; i < totalSamples; i += blockSize) {
    const end = Math.min(i + blockSize, totalSamples);
    const leftChunk = floatTo16Bit(leftFloat, i, end);
    let mp3buf;
    if (numChannels === 2 && rightFloat) {
      const rightChunk = floatTo16Bit(rightFloat, i, end);
      mp3buf = mp3encoder.encodeBuffer(leftChunk, rightChunk);
    } else {
      mp3buf = mp3encoder.encodeBuffer(leftChunk);
    }
    if (mp3buf.length > 0) {
      mp3Chunks.push(new Int8Array(mp3buf));
    }
    await new Promise((r) => setTimeout(r, 0));
  }

  const endBuf = mp3encoder.flush();
  if (endBuf.length > 0) {
    mp3Chunks.push(new Int8Array(endBuf));
  }

  return new Blob(mp3Chunks, { type: 'audio/mpeg' });
}

function analyzeVoiceSampleDSP(buffer) {
  const raw = buffer.getChannelData(0);
  const sr = buffer.sampleRate;

  const frameSize = Math.floor(sr * 0.04);
  const hop = Math.floor(sr * 0.02);
  const minLag = Math.floor(sr / 310);
  const maxLag = Math.floor(sr / 75);

  const detectedF0s = [];
  let lowEnergySum = 0;
  let highEnergySum = 0;

  for (let start = 0; start + frameSize < raw.length && detectedF0s.length < 60; start += hop) {
    let rms = 0;
    let diffEnergy = 0;
    for (let i = 0; i < frameSize; i++) {
      const v = raw[start + i];
      rms += v * v;
      if (i > 0) {
        const d = v - raw[start + i - 1];
        diffEnergy += d * d;
      }
    }
    rms = Math.sqrt(rms / frameSize);
    if (rms < 0.018) continue;

    lowEnergySum += rms;
    highEnergySum += Math.sqrt(diffEnergy / frameSize);

    let bestLag = -1;
    let bestCorr = 0;
    const step = sr > 32000 ? 2 : 1;
    for (let lag = minLag; lag <= maxLag; lag += step) {
      let sum = 0;
      let normA = 0;
      let normB = 0;
      for (let i = 0; i < frameSize - lag; i += step) {
        const a = raw[start + i];
        const b = raw[start + i + lag];
        sum += a * b;
        normA += a * a;
        normB += b * b;
      }
      const denom = Math.sqrt(normA * normB);
      const corr = denom > 0 ? sum / denom : 0;
      if (corr > bestCorr) {
        bestCorr = corr;
        bestLag = lag;
      }
    }

    if (bestCorr > 0.55 && bestLag > 0) {
      const f0 = sr / bestLag;
      if (f0 >= 75 && f0 <= 310) {
        detectedF0s.push(f0);
      }
    }
  }

  detectedF0s.sort((a, b) => a - b);
  const medianF0 =
    detectedF0s.length > 0
      ? Math.round(detectedF0s[Math.floor(detectedF0s.length / 2)])
      : 132;

  const brightnessRatio = lowEnergySum > 0 ? highEnergySum / lowEnergySum : 0.35;
  const warmthDb = Math.max(2, Math.min(9, Math.round(8 - brightnessRatio * 8)));
  const clarityDb = Math.max(3, Math.min(9, Math.round(3 + brightnessRatio * 10)));

  let matchedVoice = 'Charon';
  let toneLabel = `Warm Narrator (${medianF0} Hz)`;
  let baseRefHz = 128;
  let customStyle =
    'Speak with a warm, natural, resonant vocal timbre matching a confident Indian narrator';

  if (medianF0 < 116) {
    matchedVoice = 'Algenib';
    baseRefHz = 106;
    toneLabel = `Deep Bass (${medianF0} Hz)`;
    customStyle =
      'Speak in a deep, heavy, bass-rich, authoritative Indian male voice with strong chest resonance';
  } else if (medianF0 < 142) {
    matchedVoice = 'Charon';
    baseRefHz = 128;
    toneLabel = `Warm Male Narrator (${medianF0} Hz)`;
    customStyle =
      'Speak in a rich, warm, cinematic Indian male storytelling voice with smooth natural pauses';
  } else if (medianF0 < 172) {
    matchedVoice = 'Puck';
    baseRefHz = 155;
    toneLabel = `Crisp Mid Tone (${medianF0} Hz)`;
    customStyle =
      'Speak in a clear, energetic, expressive mid-tone Indian voice with lively natural rhythm';
  } else if (medianF0 < 215) {
    matchedVoice = 'Aoede';
    baseRefHz = 192;
    toneLabel = `Warm Female (${medianF0} Hz)`;
    customStyle =
      'Speak in a warm, graceful, expressive Indian female storytelling voice with clear emotion';
  } else {
    matchedVoice = 'Laomedeia';
    baseRefHz = 230;
    toneLabel = `Bright Female (${medianF0} Hz)`;
    customStyle =
      'Speak in a bright, sweet, lively Indian female voice with crisp clarity';
  }

  const finePitch = Number(
    Math.max(0.91, Math.min(1.1, medianF0 / baseRefHz)).toFixed(2)
  );

  return {
    f0Hz: medianF0,
    pitch: finePitch,
    warmth: warmthDb,
    clarity: clarityDb,
    voiceName: matchedVoice,
    toneLabel,
    customStyle
  };
}

async function renderStyledTtsBuffer(
  buffer,
  pitchVal = 1.0,
  rateVal = 1.0,
  warmthGain = 2,
  clarityGain = 3
) {
  const combinedRate = Math.max(0.7, Math.min(1.4, rateVal * pitchVal));
  if (Math.abs(combinedRate - 1.0) < 0.02 && warmthGain === 0 && clarityGain === 0) {
    return buffer;
  }
  const outLength = Math.max(1, Math.ceil(buffer.length / combinedRate));
  const offlineCtx = new OfflineAudioContext(1, outLength, buffer.sampleRate);

  const source = offlineCtx.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = combinedRate;

  const bassNode = offlineCtx.createBiquadFilter();
  bassNode.type = 'lowshelf';
  bassNode.frequency.value = 150;
  bassNode.gain.value = warmthGain;

  const clarityNode = offlineCtx.createBiquadFilter();
  clarityNode.type = 'highshelf';
  clarityNode.frequency.value = 3200;
  clarityNode.gain.value = clarityGain;

  source.connect(bassNode);
  bassNode.connect(clarityNode);
  clarityNode.connect(offlineCtx.destination);

  source.start(0);
  return await offlineCtx.startRendering();
}

const REGION_FILTERS = [
  { id: 'all', label: '🇮🇳 All India (32)' },
  { id: 'north', label: '🏔️ North & Desi' },
  { id: 'west_east', label: '🏜️ West & East' },
  { id: 'south', label: '🌴 South India' }
];

const ACCENT_PRESETS = [
  {
    id: 'hindi',
    region: 'north',
    name: 'हिंदी स्टोरीटेलर (Hindi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in authentic Indian Hindi with crisp diction, accurate pronunciation of nukta and numbers, and natural documentary pauses',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-indigo-500 to-blue-600',
    sample: 'नमस्कार दोस्तों! स्वागत है आपका किस्से कहानियाँ में। आज फिर इतिहास के एक भूले हुए पन्ने को पलटते हैं।',
    desc: '5 Models (3M + 2F) • YouTube & Stories'
  },
  {
    id: 'haryanvi',
    region: 'north',
    name: 'हरियाणवी (Haryanvi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Algenib',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in a natural Desi Haryanvi regional Indian accent with authentic local Haryanvi tone and rhythm',
    pitch: 0.97,
    rate: 0.98,
    color: 'from-amber-500 to-orange-600',
    sample: 'राम राम भाई सारया ने! के हाल चाल सै थारे? म्हारी बोली में दम सै!',
    desc: '5 Models (3M + 2F) • Desi Haryanvi Swag'
  },
  {
    id: 'punjabi',
    region: 'north',
    name: 'ਪੰਜਾਬੀ (Punjabi)',
    badge: '5 Voices',
    langCode: 'pa-IN',
    voiceName: 'Puck',
    femaleVoice: 'Laomedeia',
    styleInstruction:
      'Speak in an authentic Punjabi accent with lively Punjabi rhythm and expressive delivery',
    pitch: 1.01,
    rate: 1.01,
    color: 'from-emerald-500 to-teal-600',
    sample: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਜੀ! ਕੀ ਹਾਲ ਚਾਲ ਨੇ ਬਾਈ? ਚੱਕ ਦੇ ਫੱਟੇ!',
    desc: '5 Models (3M + 2F) • Energetic Punjabi'
  },
  {
    id: 'rajasthani',
    region: 'west_east',
    name: 'राजस्थानी (Marwadi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Orus',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a warm, royal, authentic Rajasthani Marwadi folk accent with traditional Rajasthani tone',
    pitch: 0.98,
    rate: 0.98,
    color: 'from-rose-500 to-orange-500',
    sample: 'खम्मा घणी सा! पधारो म्हारे देस, कांई हाल चाल है थारा?',
    desc: '5 Models (3M + 2F) • Royal Marwadi'
  },
  {
    id: 'bhojpuri',
    region: 'north',
    name: 'भोजपुरी (Bhojpuri)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Fenrir',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in a lively, expressive, authentic Bhojpuri regional Indian accent with warm Purvanchal folk energy',
    pitch: 1.0,
    rate: 1.01,
    color: 'from-orange-500 to-red-600',
    sample: 'का हाल बा भईया? रउवा सबन के प्रणाम बा, आज त गर्दा उड़ा दीं!',
    desc: '5 Models (3M + 2F) • Garda Bhojpuri'
  },
  {
    id: 'urdu',
    region: 'north',
    name: 'उर्दू / दास्तानगोई (Urdu)',
    badge: '5 Voices',
    langCode: 'ur-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a poised, poetic Hindustani Urdu Dastangoi storytelling accent with crystal-clear talaffuz and soulful emotion',
    pitch: 0.97,
    rate: 0.97,
    color: 'from-purple-500 to-indigo-600',
    sample: 'ज़रा सोचिए, छह अगस्त अठारह सौ छप्पन की एक भीगी हुई शाम है। कलकत्ता के हॉल में झाड़-फ़ानूस जल रहे हैं।',
    desc: '5 Models (3M + 2F) • Poetic Dastangoi'
  },
  {
    id: 'kashmiri',
    region: 'north',
    name: 'कश्मीरी (Kashmiri)',
    badge: '5 Voices',
    langCode: 'ks-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a gentle, poetic, authentic Kashmiri accent with warm Himalayan valley intonation',
    pitch: 1.0,
    rate: 0.97,
    color: 'from-cyan-500 to-blue-600',
    sample: 'अस्सलामु अलैकुम! तोहि छुइ वारय? कश्मीरुक हुस्न छु बेमिसाल!',
    desc: '5 Models (3M + 2F) • Sweet Kashmiri'
  },
  {
    id: 'pahadi',
    region: 'north',
    name: 'डोगरी / पहाड़ी (Pahadi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Puck',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a sweet, melodic Dogri and Himachali Pahadi regional Indian accent with pleasant mountain warmth',
    pitch: 1.01,
    rate: 0.99,
    color: 'from-teal-500 to-emerald-600',
    sample: 'जय देवा! केह् हाल चाल ऐ तुंदा? पहाड़ां दी हवा बड़ी प्यारी ऐ।',
    desc: '5 Models (3M + 2F) • Dogri & Himachali'
  },
  {
    id: 'marathi',
    region: 'west_east',
    name: 'मराठी (Marathi)',
    badge: '5 Voices',
    langCode: 'mr-IN',
    voiceName: 'Orus',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in a clear, proud, authentic Marathi accent with natural Maharashtrian pronunciation',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-amber-600 to-red-600',
    sample: 'नमस्कार मंडळी! कसे आहात सगळे? देसी व्हॉइस एआय मध्ये तुमचं स्वागत आहे!',
    desc: '5 Models (3M + 2F) • Crisp Marathi'
  },
  {
    id: 'gujarati',
    region: 'west_east',
    name: 'ગુજરાતી (Gujarati)',
    badge: '5 Voices',
    langCode: 'gu-IN',
    voiceName: 'Puck',
    femaleVoice: 'Laomedeia',
    styleInstruction:
      'Speak in a cheerful, friendly, authentic Gujarati accent with warm Gujarati sweetness',
    pitch: 1.01,
    rate: 1.01,
    color: 'from-pink-500 to-rose-600',
    sample: 'કેમ છો મિત્રો! મજામાં ને? દેસી વોઇસ એઆઈ સ્ટુડિયોમાં આપનું સ્વાગત છે!',
    desc: '5 Models (3M + 2F) • Sweet Gujarati'
  },
  {
    id: 'bengali',
    region: 'west_east',
    name: 'বাংলা (Bengali)',
    badge: '5 Voices',
    langCode: 'bn-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a cultured, sweet, authentic Indian Bengali accent with natural Bangla literary warmth',
    pitch: 1.0,
    rate: 0.99,
    color: 'from-sky-500 to-indigo-600',
    sample: 'নমস্কার বন্ধুরা! কেমন আছেন সবাই? আমাদের ভয়েস স্টুডিওতে স্বাগতম!',
    desc: '5 Models (3M + 2F) • Mishti Bangla'
  },
  {
    id: 'odia',
    region: 'west_east',
    name: 'ଓଡ଼ିଆ (Odia)',
    badge: '5 Voices',
    langCode: 'or-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a soft, melodious, authentic Odia accent with clear natural Odisha pronunciation',
    pitch: 1.0,
    rate: 0.99,
    color: 'from-violet-500 to-purple-600',
    sample: 'ନମସ୍କାର ବନ୍ଧୁଗଣ! ଆପଣମାନେ କେମିତି ଅଛନ୍ତି? ଦେଶୀ ଭଏସ୍ ଏଆଇ କୁ ସ୍ୱାଗତ!',
    desc: '5 Models (3M + 2F) • Melodious Odia'
  },
  {
    id: 'assamese',
    region: 'west_east',
    name: 'অসমীয়া (Assamese)',
    badge: '5 Voices',
    langCode: 'as-IN',
    voiceName: 'Puck',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a gentle, natural, authentic Assamese accent with warm Northeast Indian intonation',
    pitch: 1.0,
    rate: 0.99,
    color: 'from-lime-500 to-emerald-600',
    sample: 'নমস্কাৰ বন্ধুসকল! আপোনালোক ভালে আছেনে? দেচী ভইচ এআই লৈ স্বাগতম!',
    desc: '5 Models (3M + 2F) • Northeast Assamese'
  },
  {
    id: 'tamil',
    region: 'south',
    name: 'தமிழ் (Tamil)',
    badge: '5 Voices',
    langCode: 'ta-IN',
    voiceName: 'Algenib',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in a rich, expressive, authentic Indian Tamil accent with crisp Tamil Nadu pronunciation',
    pitch: 0.98,
    rate: 1.0,
    color: 'from-red-500 to-amber-600',
    sample: 'வணக்கம் நண்பர்களே! எப்படி இருக்கீங்க? தேசி வாய்ஸ் ஏஐ ஸ்டுடியோவிற்கு வரவேற்கிறோம்!',
    desc: '5 Models (3M + 2F) • Expressive Tamil'
  },
  {
    id: 'telugu',
    region: 'south',
    name: 'తెలుగు (Telugu)',
    badge: '5 Voices',
    langCode: 'te-IN',
    voiceName: 'Orus',
    femaleVoice: 'Laomedeia',
    styleInstruction:
      'Speak in an energetic, clear, authentic Telugu accent with expressive Andhra and Telangana warmth',
    pitch: 1.0,
    rate: 1.01,
    color: 'from-amber-500 to-yellow-600',
    sample: 'నమస్కారం మిత్రులారా! అందరూ ఎలా ఉన్నారు? దేశీ వాయిస్ ఏఐ స్టూడియోకి స్వాగతం!',
    desc: '5 Models (3M + 2F) • Tollywood Telugu'
  },
  {
    id: 'kannada',
    region: 'south',
    name: 'ಕನ್ನಡ (Kannada)',
    badge: '5 Voices',
    langCode: 'kn-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a warm, clear, authentic Kannada accent with natural Karnataka pronunciation',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-yellow-500 to-red-500',
    sample: 'ನಮಸ್ಕಾರ ಸ್ನೇಹಿತರೇ! ಎಲ್ಲರೂ ಹೇಗಿದ್ದೀರಾ? ದೇಸಿ ವಾಯ್ಸ್ ಎಐ ಸ್ಟುಡಿಯೋಗೆ ಸ್ವಾಗತ!',
    desc: '5 Models (3M + 2F) • Clear Kannada'
  },
  {
    id: 'malayalam',
    region: 'south',
    name: 'മലയാളം (Malayalam)',
    badge: '5 Voices',
    langCode: 'ml-IN',
    voiceName: 'Puck',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a smooth, natural, authentic Malayalam accent with pleasant Kerala coastal cadence',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-emerald-600 to-green-500',
    sample: 'നമസ്കാരം സുഹൃത്തുക്കളെ! സുഖമാണോ? ദേശി വോയ്സ് എഐ സ്റ്റുഡിയോയിലേക്ക് സ്വാഗതം!',
    desc: '5 Models (3M + 2F) • Smooth Malayalam'
  },
  {
    id: 'garhwali',
    region: 'north',
    name: 'गढ़वाली (Garhwali)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a warm, melodic, authentic Garhwali Uttarakhand mountain accent using natural Garhwali intonation and Devanagari Hindi pronunciation',
    pitch: 1.0,
    rate: 0.97,
    color: 'from-emerald-500 to-cyan-600',
    sample: 'पैलाग दगड़ियों! कखि जाणा छौ? आज हम त्वेकु एक मजेदार पहाड़ी किस्सा सुणाणु छौं।',
    desc: '5 Models (3M + 2F) • Devbhoomi Garhwali'
  },
  {
    id: 'kumauni',
    region: 'north',
    name: 'कुमाऊँनी (Kumauni)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Puck',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a sweet, sing-song, authentic Kumauni Uttarakhand hill accent with gentle natural Kumauni cadence',
    pitch: 1.01,
    rate: 0.98,
    color: 'from-teal-500 to-sky-600',
    sample: 'पैलाग दाज्यू! कैस छौ? आज हमार पहाड़ की एक मीठी अर असली बात सुणौ।',
    desc: '5 Models (3M + 2F) • Sweet Kumauni'
  },
  {
    id: 'himachali',
    region: 'north',
    name: 'हिमाचली (Himachali)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Puck',
    femaleVoice: 'Laomedeia',
    styleInstruction:
      'Speak in a warm, friendly, authentic Himachali Pahadi regional accent with sweet Himachal valley intonation',
    pitch: 1.01,
    rate: 0.99,
    color: 'from-blue-500 to-emerald-500',
    sample: 'राम-राम भाई जी! क्या हाल-चाल हन? आज पहाड़ां दी एक बढ़िया कहानी सुणो।',
    desc: '5 Models (3M + 2F) • Pahadi Himachali'
  },
  {
    id: 'gurjari',
    region: 'north',
    name: 'गुर्जरी (Gurjari)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Algenib',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in authentic Gurjari / Gujjar dialect accent. STRICT PHONETIC RULES: Convert "aa" sounds to rounded "o" sounds in greetings and verbs (e.g., राम-राम as रोम-रोम, जा रहा है as जारो है, कर रहा है as कर रो है, खा रहा है as खारो है, गाँव as गाम). IMPORTANT: Always end sentences with "है" (NEVER replace "है" with Haryanvi "सै"). Keep tone bold, rustic, grounded, and natural.',
    pitch: 0.96,
    rate: 0.98,
    color: 'from-amber-600 to-orange-700',
    sample: 'रोम-रोम भाई! कहाँ जारो है, क्या कर रो है? अपणे गाम में आज बड़ी बढ़िया बात हो रही है, सुन ले तू भी!',
    desc: '5 Models (3M + 2F) • Desi Gurjari Swag'
  },
  {
    id: 'awadhi',
    region: 'north',
    name: 'अवधी (Awadhi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a sweet, polite, culturally rich authentic Awadhi accent from Uttar Pradesh with soft poetic cadence',
    pitch: 1.0,
    rate: 0.98,
    color: 'from-orange-400 to-rose-500',
    sample: 'का हाल बा भैया? अरे सुनौ, आज एक ठो बड़ी गजब कहानी लइके आए हन हम।',
    desc: '5 Models (3M + 2F) • Sweet Awadhi'
  },
  {
    id: 'braj',
    region: 'north',
    name: 'ब्रज (Braj Bhasha)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Orus',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a devotional, melodic, sweet authentic Braj Bhasha accent from Mathura Vrindavan with loving rhythmic flow',
    pitch: 1.0,
    rate: 0.97,
    color: 'from-yellow-500 to-pink-500',
    sample: 'राधे-राधे भैया! कहाँ जाइ रह्यौ है? चल आज तुझे ब्रज की एक प्यारी सी कथा सुनावौं।',
    desc: '5 Models (3M + 2F) • Mathura Braj Bhasha'
  },
  {
    id: 'bundeli',
    region: 'north',
    name: 'बुंदेली (Bundeli)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Algenib',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a bold, earthy, authentic Bundeli accent from Bundelkhand (MP/UP) with warm folk rhythm and clear Devanagari pronunciation',
    pitch: 0.97,
    rate: 0.98,
    color: 'from-amber-500 to-red-600',
    sample: 'राम-राम दद्दा! काय भैया, का हाल-चाल हैं? आज बुंदेलखंड की एक धांसू कहानी सुनो।',
    desc: '5 Models (3M + 2F) • Bundelkhand Bundeli'
  },
  {
    id: 'bagheli',
    region: 'north',
    name: 'बघेली (Bagheli)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a polite, warm, authentic Bagheli accent from Baghelkhand (Rewa/Satna) with soft natural intonation',
    pitch: 0.99,
    rate: 0.98,
    color: 'from-orange-500 to-amber-600',
    sample: 'प्रणाम भैया! का होइ रहा है? आज हम तोहका एक बढ़िया देसी किस्सा सुनाइत हन।',
    desc: '5 Models (3M + 2F) • Rewa Bagheli'
  },
  {
    id: 'malwi',
    region: 'west_east',
    name: 'मालवी (Malwi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Puck',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in a cheerful, sweet, authentic Malwi accent from Indore Ujjain Malwa region with warm local tone',
    pitch: 1.0,
    rate: 0.99,
    color: 'from-pink-500 to-orange-500',
    sample: 'राम-राम सा! कस्या हो? आज मालवा री एक मीठी अर मजेदार बात सांभळो।',
    desc: '5 Models (3M + 2F) • Indore/Ujjain Malwi'
  },
  {
    id: 'nimadi',
    region: 'west_east',
    name: 'निमाड़ी (Nimadi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Orus',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a rustic, friendly, authentic Nimadi accent from Nimar (Khargone/Khandwa) with clear regional cadence',
    pitch: 0.98,
    rate: 0.98,
    color: 'from-rose-500 to-amber-500',
    sample: 'राम-राम दादा! काय रे, कसो काई है? आज निमाड़ की एक खास कहानी सुनो।',
    desc: '5 Models (3M + 2F) • Nimar Nimadi'
  },
  {
    id: 'mewati',
    region: 'north',
    name: 'मेवाती (Mewati)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Algenib',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in a natural, authentic Mewati accent from Mewat (Alwar/Nuh) blending Haryanvi and Rajasthani folk warmth',
    pitch: 0.97,
    rate: 0.98,
    color: 'from-emerald-600 to-amber-500',
    sample: 'राम-राम भाई! कित जा रयो है? आज मेवात की एक जबरदस्त बात बता रयो हूँ।',
    desc: '5 Models (3M + 2F) • Desi Mewati'
  },
  {
    id: 'chhattisgarhi',
    region: 'west_east',
    name: 'छत्तीसगढ़ी (Chhattisgarhi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Puck',
    femaleVoice: 'Laomedeia',
    styleInstruction:
      'Speak in a sweet, lively, authentic Chhattisgarhi accent with cheerful Central Indian folk intonation',
    pitch: 1.0,
    rate: 0.99,
    color: 'from-emerald-500 to-teal-500',
    sample: 'जय जोहार संगवारी! कइसे हावस? आज मैं तोला एक ठन बड़ मजेदार कहानी सुनाहूँ।',
    desc: '5 Models (3M + 2F) • Sweet Chhattisgarhi'
  },
  {
    id: 'maithili',
    region: 'west_east',
    name: 'मैथिली (Maithili)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Speak in a gentle, cultured, ultra-polite authentic Maithili accent from Mithila Bihar with melodious poetic rhythm',
    pitch: 1.0,
    rate: 0.97,
    color: 'from-violet-500 to-pink-500',
    sample: 'प्रणाम! की हाल-चाल अछि? आइ हम अहाँकेँ एकटा बड्ड नीक गप सुना रहल छी।',
    desc: '5 Models (3M + 2F) • Sweet Mithila Maithili'
  },
  {
    id: 'magahi',
    region: 'west_east',
    name: 'मगही (Magahi)',
    badge: '5 Voices',
    langCode: 'hi-IN',
    voiceName: 'Fenrir',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in a lively, earthy, authentic Magahi accent from Patna Gaya Bihar with expressive natural cadence',
    pitch: 0.99,
    rate: 1.0,
    color: 'from-red-500 to-orange-500',
    sample: 'का हाल हौ भाई? आज तोहरा हम एक ठो मस्त कहानी सुनावै जा रहल हियो।',
    desc: '5 Models (3M + 2F) • Desi Magahi'
  },
  {
    id: 'indian_english',
    region: 'north',
    name: 'Indian English',
    badge: '5 Voices',
    langCode: 'en-IN',
    voiceName: 'Orus',
    femaleVoice: 'Kore',
    styleInstruction:
      'Speak in a confident, warm, natural Indian English accent suitable for documentaries, podcasts, and storytelling',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-blue-500 to-cyan-600',
    sample: 'Hello friends! Welcome to DesiVoice AI Bharat Studio, now featuring 160 distinct AI voice models across 32 Indian languages and dialects!',
    desc: '5 Models (3M + 2F) • Pan-India English'
  }
];

function applyDialectTouch(inputText, accentId) {
  let text = inputText;
  if (accentId === 'haryanvi') {
    const map = [
      [/नमस्ते|हेलो/gi, 'राम राम भाई'],
      [/क्या कर रहे हो/gi, 'के करै सै'],
      [/कैसे हो/gi, 'के हाल चाल सै'],
      [/मेरा/gi, 'म्हारा'],
      [/तुम्हारा|आपका/gi, 'थारा'],
      [/कहाँ/gi, 'कड़ै'],
      [/बहुत अच्छा/gi, 'कती एक नंबर'],
      [/\bहै\b/gi, 'सै'],
      [/\bहैं\b/gi, 'सैं'],
      [/मित्र|दोस्त/gi, 'मित्तर']
    ];
    map.forEach(([regex, rep]) => {
      text = text.replace(regex, rep);
    });
  } else if (accentId === 'punjabi') {
    const map = [
      [/नमस्ते|हेलो/gi, 'सत श्री अकाल जी'],
      [/कैसे हो/gi, 'की हाल चाल ने सोहणेयो'],
      [/मेरा/gi, 'साड्डा'],
      [/तुम्हारा|आपका/gi, 'तुहाड्डा'],
      [/भाई|मित्र|दोस्त/gi, 'पाजी'],
      [/बहुत अच्छा/gi, 'बल्ले बल्ले कमाल'],
      [/क्या/gi, 'की']
    ];
    map.forEach(([regex, rep]) => {
      text = text.replace(regex, rep);
    });
  } else if (accentId === 'rajasthani') {
    const map = [
      [/नमस्ते|हेलो/gi, 'खम्मा घणी सा'],
      [/कैसे हो/gi, 'कांई हाल चाल है सा'],
      [/मेरा/gi, 'म्हारो'],
      [/तुम्हारा|आपका/gi, 'थारो'],
      [/अच्छा/gi, 'चोखो'],
      [/स्वागत है/gi, 'पधारो म्हारे देस']
    ];
    map.forEach(([regex, rep]) => {
      text = text.replace(regex, rep);
    });
  } else if (accentId === 'bhojpuri') {
    const map = [
      [/नमस्ते|हेलो/gi, 'प्रणाम भईया'],
      [/कैसे हो/gi, 'का हाल बा'],
      [/तुम्हारा|आपका/gi, 'रउवा'],
      [/अच्छा/gi, 'बढ़िया'],
      [/\bहै\b/gi, 'बा']
    ];
    map.forEach(([regex, rep]) => {
      text = text.replace(regex, rep);
    });
  }
  return text;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 900);
    return () => clearTimeout(t);
  }, []);

  const [installPrompt, setInstallPrompt] = useState(null);
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const [activeTab, setActiveTab] = useState('tts');
  const [toast, setToast] = useState(null);
  const [inlineError, setInlineError] = useState('');
  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 5000);
  };

  // --- AUTH, PLAN & CLOUD SYNC STATES ---
  const [user, setUser] = useState(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [isAdminUnlocked, setIsAdminUnlocked] = useState(() => {
    try {
      return localStorage.getItem('desivoice_admin_vip') === 'true';
    } catch {
      return false;
    }
  });
  const [isProUser, setIsProUser] = useState(() => {
    try {
      return localStorage.getItem('desivoice_pro_active') === 'true';
    } catch {
      return false;
    }
  });
  const [activePlanId, setActivePlanId] = useState(() => {
    try {
      return localStorage.getItem('desivoice_active_plan') || 'free';
    } catch {
      return 'free';
    }
  });
  const [minutesUsed, setMinutesUsed] = useState(() => {
    try {
      return parseFloat(localStorage.getItem('desivoice_mins_used') || '0') || 0;
    } catch {
      return 0;
    }
  });
  const [planMinutesLimit, setPlanMinutesLimit] = useState(() => {
    try {
      const saved = parseFloat(localStorage.getItem('desivoice_plan_limit') || String(FREE_TRIAL_MINUTES));
      return Number.isFinite(saved) && saved >= FREE_TRIAL_MINUTES ? saved : FREE_TRIAL_MINUTES;
    } catch {
      return FREE_TRIAL_MINUTES;
    }
  });

  const [clonedVoices, setClonedVoices] = useState(() => {
    try {
      const saved = localStorage.getItem('desivoice_cloned_voices_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return mergeClonedVoicesList(parsed, []);
        }
      }
    } catch {}
    return [DEFAULT_DEMO_CLONE];
  });

  // Fresh refs to avoid stale closures inside async Razorpay / Firebase callbacks
  const userRef = useRef(user);
  const isProUserRef = useRef(isProUser);
  const minutesUsedRef = useRef(minutesUsed);
  const planMinutesLimitRef = useRef(planMinutesLimit);
  const clonedVoicesRef = useRef(clonedVoices);

  useEffect(() => { userRef.current = user; }, [user]);
  useEffect(() => { isProUserRef.current = isProUser; }, [isProUser]);
  useEffect(() => { minutesUsedRef.current = minutesUsed; }, [minutesUsed]);
  useEffect(() => { planMinutesLimitRef.current = planMinutesLimit; }, [planMinutesLimit]);
  useEffect(() => { clonedVoicesRef.current = clonedVoices; }, [clonedVoices]);

  const syncUserToFirestore = (uid, payload) => {
    if (!uid || !window.firebase || !window.firebase.firestore) return;
    window.firebase
      .firestore()
      .collection('users')
      .doc(uid)
      .set({ ...payload, updatedAt: new Date().toISOString() }, { merge: true })
      .catch((err) => {
        console.warn('Firestore write warning:', err?.message || err);
      });
  };

  // Load Firebase Auth + Firestore CDN and sync user's plan, minutes & cloned voices
  useEffect(() => {
    const loadScript = (src) =>
      new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve(true);
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => resolve(true);
        s.onerror = () => resolve(false);
        document.body.appendChild(s);
      });

    let unsub = null;
    (async () => {
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
      if (window.firebase) {
        if (!window.firebase.apps.length) {
          window.firebase.initializeApp(FIREBASE_CONFIG);
        }
        unsub = window.firebase.auth().onAuthStateChanged(async (u) => {
          setUser(u || null);
          userRef.current = u || null;

          if (u && window.firebase.firestore) {
            try {
              const docRef = window.firebase.firestore().collection('users').doc(u.uid);
              const snap = await docRef.get();

              if (snap.exists) {
                const data = snap.data() || {};
                const cloudIsPro = Boolean(data.isProUser);
                const cloudPlanId = String(data.planId || (cloudIsPro ? 'starter' : 'free'));
                const cloudLimit =
                  typeof data.planMinutesLimit === 'number' && Number.isFinite(data.planMinutesLimit)
                    ? data.planMinutesLimit
                    : FREE_TRIAL_MINUTES;
                const cloudUsed =
                  typeof data.minutesUsed === 'number' && Number.isFinite(data.minutesUsed)
                    ? data.minutesUsed
                    : 0;

                setIsProUser(cloudIsPro);
                setActivePlanId(cloudPlanId);
                setPlanMinutesLimit(cloudLimit);
                setMinutesUsed(cloudUsed);

                try {
                  localStorage.setItem('desivoice_pro_active', String(cloudIsPro));
                  localStorage.setItem('desivoice_active_plan', cloudPlanId);
                  localStorage.setItem('desivoice_plan_limit', String(cloudLimit));
                  localStorage.setItem('desivoice_mins_used', String(cloudUsed));
                } catch {}

                // Merge cloud + local custom cloned voices cleanly so none are lost
                const mergedClones = mergeClonedVoicesList(data.clonedVoices || [], clonedVoicesRef.current);
                setClonedVoices(mergedClones);
                try {
                  localStorage.setItem('desivoice_cloned_voices_v2', JSON.stringify(mergedClones));
                } catch {}

                const cloudCustomCount = (Array.isArray(data.clonedVoices) ? data.clonedVoices : []).filter(
                  (c) => c?.id !== 'clone-demo'
                ).length;
                const mergedCustom = mergedClones.filter((c) => c.id !== 'clone-demo');
                if (mergedCustom.length > cloudCustomCount) {
                  syncUserToFirestore(u.uid, { clonedVoices: mergedCustom });
                }
              } else {
                // First login on this Google account — lock in any free minutes already used on this device
                const localUsed = Math.min(FREE_TRIAL_MINUTES, Math.max(0, minutesUsedRef.current || 0));
                const localCustomClones = clonedVoicesRef.current.filter((c) => c.id !== 'clone-demo');
                await docRef.set(
                  {
                    email: u.email || '',
                    displayName: u.displayName || '',
                    isProUser: false,
                    planId: 'free',
                    planMinutesLimit: FREE_TRIAL_MINUTES,
                    minutesUsed: localUsed,
                    clonedVoices: localCustomClones,
                    createdAt: new Date().toISOString()
                  },
                  { merge: true }
                );
                setIsProUser(false);
                setActivePlanId('free');
                setPlanMinutesLimit(FREE_TRIAL_MINUTES);
                setMinutesUsed(localUsed);
                try {
                  localStorage.setItem('desivoice_pro_active', 'false');
                  localStorage.setItem('desivoice_active_plan', 'free');
                  localStorage.setItem('desivoice_plan_limit', String(FREE_TRIAL_MINUTES));
                  localStorage.setItem('desivoice_mins_used', String(localUsed));
                } catch {}
              }
            } catch (err) {
              console.warn('Firestore sync warning:', err?.message || err);
            }
          }
        });
      }
    })();

    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  const [uiLang, setUiLang] = useState(() => {
    try {
      return localStorage.getItem('desivoice_ui_lang') || 'hi';
    } catch {
      return 'hi';
    }
  });
  const [customApiKey, setCustomApiKey] = useState(() => {
    try {
      return localStorage.getItem('desivoice_custom_key') || '';
    } catch {
      return '';
    }
  });
  const [chunkSizeLimit, setChunkSizeLimit] = useState(850);
  const [mp3Bitrate, setMp3Bitrate] = useState(320);

  const ui = UI_TEXT[uiLang] || UI_TEXT.hi;
  const isEnUi = uiLang !== 'hi' && uiLang !== 'hr';

  const handleInstallApp = async () => {
    if (!installPrompt) {
      showToast(
        isEnUi
          ? 'Tap browser menu (⋮) and select "Add to Home Screen"'
          : 'ऊपर 3 डॉट (⋮) दबाकर "Add to Home Screen / Install App" चुनें!',
        'info'
      );
      return;
    }
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
      showToast('DesiVoice AI ऐप आपके फोन में इंस्टॉल हो गई! 🎉', 'success');
    }
  };

  const handleGoogleLogin = async () => {
    if (!window.firebase) {
      showToast('Google Login लोड हो रहा है, 2 सेकंड रुकें...', 'info');
      return;
    }
    setIsLoggingIn(true);
    try {
      const provider = new window.firebase.auth.GoogleAuthProvider();
      const result = await window.firebase.auth().signInWithPopup(provider);
      setUser(result.user);
      userRef.current = result.user;
      showToast(`स्वागत है, ${result.user.displayName || 'User'}! 🎉`, 'success');
    } catch (err) {
      showToast(err?.message || 'Google Login रद्द हो गया।', 'error');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (window.firebase) {
      await window.firebase.auth().signOut();
      setUser(null);
      userRef.current = null;
      // Clear active PRO entitlement from UI on logout; keep minutesUsed so logout can't reset free trial
      setIsProUser(false);
      setActivePlanId('free');
      setPlanMinutesLimit(FREE_TRIAL_MINUTES);
      try {
        localStorage.setItem('desivoice_pro_active', 'false');
        localStorage.setItem('desivoice_active_plan', 'free');
        localStorage.setItem('desivoice_plan_limit', String(FREE_TRIAL_MINUTES));
      } catch {}
      showToast('आप लॉगआउट हो गए हैं।', 'info');
    }
  };

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState('starter');
  const [pinInput, setPinInput] = useState('');
  const [serverKeyStatus, setServerKeyStatus] = useState(null);
  const [isCheckingServerKeys, setIsCheckingServerKeys] = useState(false);
  const [activeLegalPage, setActiveLegalPage] = useState(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Strict minute enforcement: Admin VIP is unlimited, Paid PRO & Free are both bound by planMinutesLimit
  const remainingMinutes = Math.max(0, Number((planMinutesLimit - minutesUsed).toFixed(2)));
  const isLimitReached = !isAdminUnlocked && minutesUsed >= planMinutesLimit;
  const hasActivePaidPlan = isProUser && !isLimitReached;
  const hasFullAccess = isAdminUnlocked || hasActivePaidPlan;

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRazorpayCheckout = async () => {
    // Require Google Login before checkout so Paid Plan is permanently linked to Gmail in Firestore
    if (!userRef.current) {
      showToast(
        isEnUi
          ? 'Please Login with Google first so your PRO plan stays safe forever!'
          : 'पहले ऊपर "Login" बटन से Google लॉगिन करें ताकि आपका पेड प्लान हमेशा सुरक्षित रहे!',
        'info'
      );
      await handleGoogleLogin();
      return;
    }

    const chosenPlan =
      PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[1];
    const effectiveCycle = chosenPlan.weeklyOnly ? 'monthly' : billingCycle;
    const amountInINR =
      effectiveCycle === 'yearly' ? chosenPlan.priceYearly : chosenPlan.priceMonthly;
    const minsGranted =
      effectiveCycle === 'yearly' ? chosenPlan.minsYearly : chosenPlan.minsMonthly;

    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_ID.startsWith('rzp_')) {
      showToast(
        isEnUi
          ? 'Razorpay KYC pending! Email us at support@desivoiceai.com for manual PRO activation.'
          : 'Razorpay Key अभी जुड़ रही है! तुरंत PRO चालू करवाने के लिए support@desivoiceai.com पर मेल करें।',
        'info'
      );
      return;
    }

    setIsProcessingPayment(true);
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      setIsProcessingPayment(false);
      showToast(
        isEnUi
          ? 'Could not load Razorpay. Check your internet connection.'
          : 'Razorpay लोड नहीं हो पाया। अपना इंटरनेट चेक करें।',
        'error'
      );
      return;
    }

    try {
      const orderRes = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountInINR,
          planId: chosenPlan.id,
          billingCycle: effectiveCycle
        })
      });
      const orderData = await orderRes.json().catch(() => ({}));
      if (!orderRes.ok || !orderData?.orderId) {
        setIsProcessingPayment(false);
        showToast(orderData?.error || `Order API Error: HTTP ${orderRes.status}`, 'error');
        return;
      }

      const activeUser = userRef.current;
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: amountInINR * 100,
        currency: 'INR',
        order_id: orderData.orderId,
        name: 'DesiVoice AI',
        description: `${chosenPlan.nameEn} (${minsGranted} Min Audio)`,
        prefill: {
          name: activeUser?.displayName || '',
          email: activeUser?.email || ''
        },
        theme: { color: '#f59e0b' },
        notes: {
          uid: activeUser?.uid || '',
          email: activeUser?.email || '',
          plan_id: chosenPlan.id,
          billing_cycle: effectiveCycle,
          minutes: String(minsGranted)
        },
        handler: function (response) {
          const currentUsed = minutesUsedRef.current || 0;
          const currentLimit = planMinutesLimitRef.current || FREE_TRIAL_MINUTES;
          const currentlyActivePaid = isProUserRef.current && currentUsed < currentLimit;
          // Roll over unused paid minutes if upgrading early; otherwise grant fresh minsGranted
          const newLimit = currentlyActivePaid
            ? Number((currentLimit + minsGranted).toFixed(2))
            : Number((currentUsed + minsGranted).toFixed(2));

          setIsProUser(true);
          setActivePlanId(chosenPlan.id);
          setPlanMinutesLimit(newLimit);

          try {
            localStorage.setItem('desivoice_pro_active', 'true');
            localStorage.setItem('desivoice_active_plan', chosenPlan.id);
            localStorage.setItem('desivoice_plan_limit', String(newLimit));
            localStorage.setItem('desivoice_last_payment_id', response?.razorpay_payment_id || '');
          } catch {}

          syncUserToFirestore(userRef.current?.uid, {
            email: userRef.current?.email || '',
            isProUser: true,
            planId: chosenPlan.id,
            planMinutesLimit: newLimit,
            minutesUsed: currentUsed,
            lastPaymentId: response?.razorpay_payment_id || '',
            lastOrderId: response?.razorpay_order_id || orderData.orderId || ''
          });

          setShowUpgradeModal(false);
          setIsProcessingPayment(false);
          showToast(
            isEnUi
              ? `Payment Successful! ${minsGranted} Min added to your PRO plan.`
              : `पेमेंट सफल! आपके अकाउंट में ${minsGranted} मिनट जुड़ गए हैं! 🎉`,
            'success'
          );
        },
        modal: {
          ondismiss: function () {
            setIsProcessingPayment(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        setIsProcessingPayment(false);
        showToast(
          response?.error?.description ||
            (isEnUi ? 'Payment failed or cancelled.' : 'पेमेंट रद्द या फेल हो गया।'),
          'error'
        );
      });
      rzp.open();
    } catch (err) {
      setIsProcessingPayment(false);
      showToast(err?.message || 'Razorpay error', 'error');
    }
  };

  const handleUnlockPin = () => {
    const cleanPin = pinInput.trim();
    if (cleanPin === ADMIN_SECRET_PIN) {
      setIsAdminUnlocked(true);
      try {
        localStorage.setItem('desivoice_admin_vip', 'true');
      } catch {}
      setPinInput('');
      setShowUpgradeModal(false);
      showToast(
        isEnUi
          ? '👑 Admin VIP Unlimited Mode Activated!'
          : '👑 Admin VIP Unlimited Mode चालू हो गया! सभी 32 भाषाएं और 160 आवाज़ें अनलॉक!',
        'success'
      );
    } else {
      showToast(isEnUi ? 'Invalid Admin PIN!' : 'गलत PIN! सही 4-अंकों का PIN डालें।', 'error');
    }
  };

  const handleLockAdminMode = () => {
    setIsAdminUnlocked(false);
    setIsProUser(false);
    setActivePlanId('free');
    setPlanMinutesLimit(FREE_TRIAL_MINUTES);
    try {
      localStorage.removeItem('desivoice_admin_vip');
      localStorage.setItem('desivoice_pro_active', 'false');
      localStorage.setItem('desivoice_active_plan', 'free');
      localStorage.setItem('desivoice_plan_limit', String(FREE_TRIAL_MINUTES));
    } catch {}
    if (!FREE_ALLOWED_ACCENTS.includes(selectedAccent)) {
      setSelectedAccent('hindi');
    }
    showToast(isEnUi ? 'Switched to Free Trial Mode (2 Min)' : 'Free Trial टेस्ट मोड (2 मिनट) चालू हो गया!', 'info');
  };

  const handleCheckServerKeys = async () => {
    setIsCheckingServerKeys(true);
    setServerKeyStatus(null);
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'checkKeys' })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        setServerKeyStatus({
          ok: true,
          totalKeys: data.totalKeys,
          maskedKeys: data.maskedKeys || []
        });
        showToast(`✅ Vercel Server: ${data.totalKeys} API Keys Ready!`, 'success');
      } else {
        setServerKeyStatus({
          ok: false,
          error: data?.error || `HTTP ${res.status}`
        });
      }
    } catch (err) {
      setServerKeyStatus({ ok: false, error: err.message });
    } finally {
      setIsCheckingServerKeys(false);
    }
  };

  const [regionFilter, setRegionFilter] = useState('all');
  const [ttsText, setTtsText] = useState(ACCENT_PRESETS[0].sample);
  const [selectedAccent, setSelectedAccent] = useState('hindi');
  const [selectedVoiceModelId, setSelectedVoiceModelId] = useState('m1_kabir');
  const [previewLoadingId, setPreviewLoadingId] = useState(null);
  const [previewPlayingId, setPreviewPlayingId] = useState(null);
  const [dialectFlavor, setDialectFlavor] = useState(false);
  const [ttsPitch, setTtsPitch] = useState(1.0);
  const [ttsRate, setTtsRate] = useState(1.0);
  const [isGeneratingTts, setIsGeneratingTts] = useState(false);
  const [chunkProgress, setChunkProgress] = useState({ current: 0, total: 0, status: '' });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastTtsBuffer, setLastTtsBuffer] = useState(null);
  const [ttsAudioUrl, setTtsAudioUrl] = useState(null);
  const [resumeState, setResumeState] = useState(null);
  const [isExportingTtsMp3, setIsExportingTtsMp3] = useState(false);

  const [newCloneName, setNewCloneName] = useState('');
  const [cloneBaseAccent, setCloneBaseAccent] = useState('hindi');
  const [isRecordingClone, setIsRecordingClone] = useState(false);
  const [cloneProgress, setCloneProgress] = useState(0);
  const [cloneMicLevel, setCloneMicLevel] = useState(0);
  const [isAnalyzingClone, setIsAnalyzingClone] = useState(false);
  const [detectedPitchFactor, setDetectedPitchFactor] = useState(0.98);
  const [scannedVoiceProfile, setScannedVoiceProfile] = useState(null);
  const [cloneSampleBuffer, setCloneSampleBuffer] = useState(null);
  const [isPlayingCloneSample, setIsPlayingCloneSample] = useState(false);

  const [audioBuffer, setAudioBuffer] = useState(null);
  const [audioSourceLabel, setAudioSourceLabel] = useState('No audio loaded');
  const [isRecordingEditor, setIsRecordingEditor] = useState(false);
  const [isPlayingEdited, setIsPlayingEdited] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isExportingEditorMp3, setIsExportingEditorMp3] = useState(false);

  const [fx, setFx] = useState({
    pitchRate: 1.0,
    bass: 4,
    clarity: 5,
    warmth: 2,
    echo: 0.06,
    compressor: true
  });

  const audioCtxRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const activeSourceNodeRef = useRef(null);
  const ttsSourceNodeRef = useRef(null);
  const previewSourceNodeRef = useRef(null);
  const previewCacheRef = useRef({});
  const htmlAudioRef = useRef(null);
  const cloneTimerRef = useRef(null);
  const cancelTtsRef = useRef(false);
  const wakeLockRef = useRef(null);

  const handleChangeUiLang = (langId) => {
    setUiLang(langId);
    try {
      localStorage.setItem('desivoice_ui_lang', langId);
    } catch {}
    const found = UI_LANGUAGES.find((l) => l.id === langId);
    showToast(`App Language: ${found ? found.name : langId} ✅`, 'success');
  };

  const handleSaveCustomKey = (val) => {
    setCustomApiKey(val);
    try {
      localStorage.setItem('desivoice_custom_key', val);
    } catch {}
  };

  const handleForceCacheRefresh = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        for (const r of regs) {
          await r.unregister();
        }
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        for (const k of keys) {
          await caches.delete(k);
        }
      }
    } catch {}
    window.location.reload();
  };

  const acquireWakeLock = async () => {
    try {
      if ('wakeLock' in navigator) {
        wakeLockRef.current = await navigator.wakeLock.request('screen');
      }
    } catch {}
  };

  const releaseWakeLock = () => {
    if (wakeLockRef.current) {
      wakeLockRef.current.release().catch(() => {});
      wakeLockRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cancelTtsRef.current = true;
      releaseWakeLock();
      clearInterval(cloneTimerRef.current);
      if (ttsSourceNodeRef.current) {
        try { ttsSourceNodeRef.current.stop(); } catch {}
      }
      if (previewSourceNodeRef.current) {
        try { previewSourceNodeRef.current.stop(); } catch {}
      }
      if (activeSourceNodeRef.current) {
        try { activeSourceNodeRef.current.stop(); } catch {}
      }
    };
  }, []);

  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const unlockAudioOnTap = () => {
    try {
      const ctx = getAudioContext();
      const silentBuf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silentBuf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {}
  };

  const stopPreviewPlayback = () => {
    if (previewSourceNodeRef.current) {
      try { previewSourceNodeRef.current.stop(); } catch {}
      previewSourceNodeRef.current = null;
    }
    setPreviewPlayingId(null);
  };

  const activeArtistObj =
    VOICE_ARTIST_MODELS.find((m) => m.id === selectedVoiceModelId) || VOICE_ARTIST_MODELS[0];

  const handlePreviewClonedVoice = async (cv, e) => {
    if (e) e.stopPropagation();

    if (!hasFullAccess && cv.id !== 'clone-demo') {
      setShowUpgradeModal(true);
      return;
    }

    if (previewPlayingId === cv.id) {
      stopPreviewPlayback();
      return;
    }

    handleStopSpeak();
    stopPreviewPlayback();
    unlockAudioOnTap();
    setSelectedAccent(cv.id);
    setTtsPitch(cv.pitch || 0.98);
    setTtsRate(cv.rate || 1.0);

    const cacheKey = `clone__${cv.id}`;
    const ctx = getAudioContext();

    const playCloneBuf = async (buf) => {
      if (ctx.state === 'suspended') {
        try { await ctx.resume(); } catch {}
      }
      const source = ctx.createBufferSource();
      source.buffer = buf;
      source.playbackRate.value = Math.max(
        0.75,
        Math.min(1.3, (cv.rate || 1.0) * (cv.pitch || 0.98))
      );

      const bassNode = ctx.createBiquadFilter();
      bassNode.type = 'lowshelf';
      bassNode.frequency.value = 150;
      bassNode.gain.value = cv.warmth ?? 6;

      const clarityNode = ctx.createBiquadFilter();
      clarityNode.type = 'highshelf';
      clarityNode.frequency.value = 3200;
      clarityNode.gain.value = cv.clarity ?? 5;

      source.connect(bassNode);
      bassNode.connect(clarityNode);
      clarityNode.connect(ctx.destination);

      previewSourceNodeRef.current = source;
      setPreviewPlayingId(cv.id);
      source.onended = () => {
        setPreviewPlayingId((prev) => (prev === cv.id ? null : prev));
      };
      source.start(0);
    };

    if (previewCacheRef.current[cacheKey]) {
      await playCloneBuf(previewCacheRef.current[cacheKey]);
      return;
    }

    const basePreset =
      ACCENT_PRESETS.find((p) => p.id === (cv.accentStyle || 'hindi')) ||
      ACCENT_PRESETS[0];
    const greetingLine = basePreset.sample;
    const fullPrompt = `${basePreset.styleInstruction}. ${cv.customStyle || ''}:\n\n${greetingLine}`;
   

    setPreviewLoadingId(cv.id);
    try {
      const randomSlot = Math.floor(Math.random() * 11);
      const { audioData, sampleRate } = await fetchGeminiNeuralTTS(
        fullPrompt,
        cv.voiceName || basePreset.voiceName || 'Charon',
        null,
        customApiKey,
        randomSlot
      );
      const rawBuf = base64Pcm16ToAudioBuffer(audioData, sampleRate, ctx);
      const cleanBuf = smoothPrepareSingleBuffer(rawBuf, ctx);
      previewCacheRef.current[cacheKey] = cleanBuf;
      await playCloneBuf(cleanBuf);
    } catch (err) {
      showToast(
        err.message ||
          (isEnUi
            ? 'Custom voice sample failed. Check API keys.'
            : 'क्लोन आवाज़ का सैंपल चलाने में दिक्कत आई, API Key चेक करें।'),
        'error'
      );
    } finally {
      setPreviewLoadingId(null);
    }
  };

  const handlePreviewArtistVoice = async (artist, e) => {
    if (e) e.stopPropagation();

    if (previewPlayingId === artist.id) {
      stopPreviewPlayback();
      return;
    }

    handleStopSpeak();
    stopPreviewPlayback();
    unlockAudioOnTap();

    setSelectedVoiceModelId(artist.id);
    const activeClone = clonedVoices.find((c) => c.id === selectedAccent);
    const currentLangId = activeClone ? activeClone.accentStyle || 'hindi' : selectedAccent;
    const basePreset =
      ACCENT_PRESETS.find((p) => p.id === currentLangId) || ACCENT_PRESETS[0];

    if (activeClone) {
      setSelectedAccent(basePreset.id);
    }
    const targetPitch = Number((basePreset.pitch * artist.pitchMod).toFixed(2));
    setTtsPitch(targetPitch);

    const cacheKey = `${basePreset.id}__${artist.id}`;
    const ctx = getAudioContext();

    const playPreviewBuf = async (buf) => {
      if (ctx.state === 'suspended') {
        try { await ctx.resume(); } catch {}
      }
      const source = ctx.createBufferSource();
      source.buffer = buf;
      source.playbackRate.value = Math.max(0.75, Math.min(1.3, basePreset.rate * targetPitch));

      const bassNode = ctx.createBiquadFilter();
      bassNode.type = 'lowshelf';
      bassNode.frequency.value = 150;
      bassNode.gain.value = artist.warmth;

      const clarityNode = ctx.createBiquadFilter();
      clarityNode.type = 'highshelf';
      clarityNode.frequency.value = 3200;
      clarityNode.gain.value = artist.clarity;

      source.connect(bassNode);
      bassNode.connect(clarityNode);
      clarityNode.connect(ctx.destination);

      previewSourceNodeRef.current = source;
      setPreviewPlayingId(artist.id);
      source.onended = () => {
        setPreviewPlayingId((prev) => (prev === artist.id ? null : prev));
      };
      source.start(0);
    };

    if (previewCacheRef.current[cacheKey]) {
      await playPreviewBuf(previewCacheRef.current[cacheKey]);
      return;
    }

    const greetingLine = getCharacterRegionalGreeting(basePreset.id, artist);
    const fullPreviewPrompt = `${basePreset.styleInstruction}. ${artist.personaPrompt}. Read the exact greeting below verbatim word-for-word:\n\n${greetingLine}`;

    setPreviewLoadingId(artist.id);
    try {
      const randomSlot = Math.floor(Math.random() * 11);
      const { audioData, sampleRate } = await fetchGeminiNeuralTTS(
        fullPreviewPrompt,
        artist.geminiVoice,
        null,
        customApiKey,
        randomSlot
      );
      const rawBuf = base64Pcm16ToAudioBuffer(audioData, sampleRate, ctx);
      const cleanBuf = smoothPrepareSingleBuffer(rawBuf, ctx);
      previewCacheRef.current[cacheKey] = cleanBuf;
      await playPreviewBuf(cleanBuf);
    } catch (err) {
      showToast(
        err.message ||
          (isEnUi ? 'Voice sample failed. Check API keys.' : 'सैंपल चलाने में दिक्कत आई, API Key चेक करें।'),
        'error'
      );
    } finally {
      setPreviewLoadingId(null);
    }
  };

  const handleSelectVoiceCard = (voiceId, isCloned = false, autoLoadSample = false) => {
    if (!hasFullAccess && !isCloned && !FREE_ALLOWED_ACCENTS.includes(voiceId)) {
      setShowUpgradeModal(true);
      return;
    }
    if (!hasFullAccess && isCloned && voiceId !== 'clone-demo') {
      setShowUpgradeModal(true);
      return;
    }

    handleStopSpeak();
    stopPreviewPlayback();
    setSelectedAccent(voiceId);

    if (isCloned) {
      const cv = clonedVoices.find((c) => c.id === voiceId);
      if (cv) {
        setTtsPitch(cv.pitch || 0.98);
        setTtsRate(cv.rate || 1.0);
        showToast(`"${cv.name}" active!`, 'success');
      }
    } else {
      const preset = ACCENT_PRESETS.find((p) => p.id === voiceId);
      if (preset) {
        const artist = VOICE_ARTIST_MODELS.find((m) => m.id === selectedVoiceModelId) || VOICE_ARTIST_MODELS[0];
        setTtsPitch(Number((preset.pitch * artist.pitchMod).toFixed(2)));
        setTtsRate(preset.rate);
        if (autoLoadSample && ttsText.length < 160) {
          setTtsText(preset.sample);
          setResumeState(null);
        }
      }
    }
  };

  const handleSelectArtistModel = (artist) => {
    handleStopSpeak();
    stopPreviewPlayback();
    setSelectedVoiceModelId(artist.id);
    const isClonedSelected = clonedVoices.some((c) => c.id === selectedAccent);
    const basePreset =
      ACCENT_PRESETS.find((p) => p.id === (isClonedSelected ? 'hindi' : selectedAccent)) ||
      ACCENT_PRESETS[0];
    if (isClonedSelected) {
      setSelectedAccent(basePreset.id);
    }
    setTtsPitch(Number((basePreset.pitch * artist.pitchMod).toFixed(2)));
  };

  const playTtsAudioBuffer = async (buffer, customClonedProfile = null) => {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
      try { await ctx.resume(); } catch {}
    }

    stopPreviewPlayback();
    if (ttsSourceNodeRef.current) {
      try { ttsSourceNodeRef.current.stop(); } catch {}
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const combinedRate = Math.max(0.65, Math.min(1.45, ttsRate * ttsPitch));
    source.playbackRate.value = combinedRate;

    const bassNode = ctx.createBiquadFilter();
    bassNode.type = 'lowshelf';
    bassNode.frequency.value = 150;
    bassNode.gain.value = customClonedProfile
      ? customClonedProfile.warmth
      : activeArtistObj.warmth;

    const clarityNode = ctx.createBiquadFilter();
    clarityNode.type = 'highshelf';
    clarityNode.frequency.value = 3200;
    clarityNode.gain.value = customClonedProfile
      ? customClonedProfile.clarity
      : activeArtistObj.clarity;

    source.connect(bassNode);
    bassNode.connect(clarityNode);
    clarityNode.connect(ctx.destination);

    ttsSourceNodeRef.current = source;
    setIsSpeaking(true);

    source.onended = () => {
      setIsSpeaking(false);
    };

    source.start(0);
  };

  const publishMergedBuffers = (buffers, chunkMetaList, totalExpected, ctx) => {
    if (!buffers || buffers.length === 0) return null;
    const mergedBuffer = mergeAudioBuffersSmooth(buffers, chunkMetaList, ctx);
    setLastTtsBuffer(mergedBuffer);

    const wavBlob = audioBufferToWav(mergedBuffer);
    setTtsAudioUrl((prevUrl) => {
      if (prevUrl) URL.revokeObjectURL(prevUrl);
      return URL.createObjectURL(wavBlob);
    });

    setAudioBuffer(mergedBuffer);
    setAudioSourceLabel(
      `${isEnUi ? activeArtistObj.shortNameEn : activeArtistObj.shortNameHi} (${buffers.length}/${totalExpected} • ${Math.round(mergedBuffer.duration)}s)`
    );
    return mergedBuffer;
  };

  // Persist exact minutes deducted after every generated chunk (blocks partial-stop bypass!)
  const persistUsedMinutes = (updatedMins) => {
    const clean = Number(updatedMins.toFixed(2));
    setMinutesUsed(clean);
    minutesUsedRef.current = clean;
    try {
      localStorage.setItem('desivoice_mins_used', String(clean));
    } catch {}
    syncUserToFirestore(userRef.current?.uid, { minutesUsed: clean });
    return clean;
  };

  const handleSpeak = async (isResuming = false) => {
    setInlineError('');
    if (!ttsText.trim()) {
      showToast(isEnUi ? 'Please enter some text or story first!' : 'कृपया पहले कुछ टेक्स्ट या कहानी लिखें!', 'error');
      return;
    }

    const activeLimit = isAdminUnlocked ? Infinity : planMinutesLimitRef.current;
    let runningMins = minutesUsedRef.current || 0;
    const currentRemaining = Math.max(0, Number((activeLimit - runningMins).toFixed(2)));

    if (!isAdminUnlocked) {
      if (!hasActivePaidPlan && !FREE_ALLOWED_ACCENTS.includes(selectedAccent) && selectedAccent !== 'clone-demo') {
        setShowUpgradeModal(true);
        return;
      }
      if (runningMins >= activeLimit) {
        setShowUpgradeModal(true);
        showToast(
          isEnUi
            ? isProUser
              ? 'Your plan minutes are used up! Recharge to continue creating stories.'
              : '2-Min Free Demo completed! Choose a ₹99 or ₹199 PRO Plan.'
            : isProUser
            ? 'आपके प्लान के सभी मिनट पूरे हो गए हैं! आगे जारी रखने के लिए रिचार्ज करें।'
            : '2 मिनट का Free ट्रायल पूरा हुआ! लंबी कहानी के लिए ₹99 या ₹199 वाला PRO प्लान चुनें।',
          'info'
        );
        return;
      }
      // On fresh start, verify estimated duration fits in remaining plan balance
      if (!isResuming) {
        const wordCount = ttsText.trim().split(/\s+/).filter(Boolean).length;
        const estimatedMinsNeeded = Math.max(0.1, Number((wordCount / 135).toFixed(2)));
        if (runningMins + estimatedMinsNeeded > activeLimit) {
          setShowUpgradeModal(true);
          showToast(
            isEnUi
              ? `Only ${currentRemaining} min left in your plan (~${estimatedMinsNeeded} min needed). Upgrade or shorten script.`
              : `आपके प्लान में सिर्फ ${currentRemaining} मिनट बचे हैं (इस स्क्रिप्ट में ~${estimatedMinsNeeded} मिनट लगेंगे)। प्लान अपग्रेड करें या स्क्रिप्ट छोटी करें।`,
            'info'
          );
          return;
        }
      }
    }

    handleStopSpeak();
    stopPreviewPlayback();
    unlockAudioOnTap();
    await acquireWakeLock();
    const ctx = getAudioContext();
    cancelTtsRef.current = false;
    setIsGeneratingTts(true);

    let styleInstruction =
      'Speak in a clear, natural Indian storytelling narrator voice with rich emotion';
    let chosenVoiceName = activeArtistObj.geminiVoice;
    let activeAccentId = selectedAccent;

    const clonedVoice = clonedVoices.find((c) => c.id === selectedAccent);
    if (clonedVoice) {
      activeAccentId = clonedVoice.accentStyle || 'hindi';
      const matchedPreset =
        ACCENT_PRESETS.find((p) => p.id === activeAccentId) || ACCENT_PRESETS[0];
      styleInstruction = clonedVoice.customStyle
        ? `${matchedPreset.styleInstruction}. ${clonedVoice.customStyle}`
        : matchedPreset.styleInstruction;
      chosenVoiceName =
        clonedVoice.voiceName || (clonedVoice.pitch > 1.05 ? 'Aoede' : 'Charon');
    } else {
      const preset = ACCENT_PRESETS.find((p) => p.id === selectedAccent) || ACCENT_PRESETS[0];
      styleInstruction = `${preset.styleInstruction}. ${activeArtistObj.personaPrompt}`;
      chosenVoiceName = activeArtistObj.geminiVoice;
    }

    const processedText = dialectFlavor
      ? applyDialectTouch(ttsText, activeAccentId)
      : ttsText;

    const chunkObjects =
      isResuming && resumeState?.chunkObjects
        ? resumeState.chunkObjects
        : splitStoryIntoSmartChunks(processedText, chunkSizeLimit);
    const generatedBuffers =
      isResuming && resumeState?.buffers ? [...resumeState.buffers] : [];
    const startIndex = isResuming && resumeState ? resumeState.nextIndex : 0;

    if (!isResuming) {
      setResumeState(null);
    }

    try {
      if (chunkObjects.length === 0) {
        throw new Error('Empty text');
      }

      for (let i = startIndex; i < chunkObjects.length; i++) {
        if (cancelTtsRef.current) break;

        if (!isAdminUnlocked && runningMins >= activeLimit) {
          setShowUpgradeModal(true);
          showToast(
            isEnUi
              ? 'Plan minute limit reached! Saved generated parts safely.'
              : 'आपके प्लान की लिमिट पूरी हो गई! बने हुए भाग सेव हैं, आगे के लिए रिचार्ज करें।',
            'info'
          );
          break;
        }

        setChunkProgress({
          current: i + 1,
          total: chunkObjects.length,
          status:
            chunkObjects.length > 1
              ? `${ui.recordingPart} ${i + 1} / ${chunkObjects.length}...`
              : isEnUi
              ? `Generating...`
              : `आवाज़ बन रही है...`
        });

           const fullPrompt = `Say the following text out loud in Hindi:\n\n${chunkObjects[i].text}`;

   

        const { audioData, sampleRate } = await fetchGeminiNeuralTTS(
          fullPrompt,
          chosenVoiceName,
          (waitSec) => {
            setChunkProgress({
              current: i + 1,
              total: chunkObjects.length,
              status: isEnUi
                ? `API Cooldown: Retrying Part ${i + 1}/${chunkObjects.length} in ${waitSec}s...`
                : `API कूलडाउन: ${waitSec}s में भाग ${i + 1}/${chunkObjects.length} बनेगा...`
            });
          },
          customApiKey,
          i
        );

        const partBuffer = base64Pcm16ToAudioBuffer(audioData, sampleRate, ctx);
        generatedBuffers.push(partBuffer);

        // Deduct exact generated chunk duration immediately for both Free and Paid users
        if (!isAdminUnlocked) {
          const partMins = Math.max(0.02, partBuffer.duration / 60);
          runningMins = persistUsedMinutes(runningMins + partMins);
        }

        publishMergedBuffers(generatedBuffers, chunkObjects, chunkObjects.length, ctx);
      }

      if (generatedBuffers.length === 0) {
        return;
      }

      const finalMerged = publishMergedBuffers(
        generatedBuffers,
        chunkObjects,
        chunkObjects.length,
        ctx
      );

      if (generatedBuffers.length < chunkObjects.length) {
        setResumeState({
          chunkObjects,
          buffers: generatedBuffers,
          nextIndex: generatedBuffers.length
        });
      } else {
        setResumeState(null);
        await playTtsAudioBuffer(finalMerged, clonedVoice || null);
        const remAfter = isAdminUnlocked
          ? '∞'
          : `${Math.max(0, Number((activeLimit - runningMins).toFixed(2)))}m`;
        showToast(
          isEnUi
            ? `Full Studio Audio (${Math.round(finalMerged.duration)}s) Ready! Balance: ${remAfter}`
            : `पूरी स्टूडियो ऑडियो (${Math.round(finalMerged.duration)}s) तैयार! बैलेंस: ${remAfter}`,
          'success'
        );
      }
    } catch (err) {
      const msg = err.message || 'API Quota or Network Error';
      setInlineError(msg);
      if (generatedBuffers.length > 0) {
        publishMergedBuffers(generatedBuffers, chunkObjects, chunkObjects.length, ctx);
        setResumeState({
          chunkObjects,
          buffers: generatedBuffers,
          nextIndex: generatedBuffers.length
        });
      }
      showToast(msg, 'error');
    } finally {
      releaseWakeLock();
      setIsGeneratingTts(false);
      setChunkProgress({ current: 0, total: 0, status: '' });
    }
  };

  const handleCancelLongGeneration = () => {
    cancelTtsRef.current = true;
    setChunkProgress((prev) => ({
      ...prev,
      status: isEnUi ? 'Saving completed parts...' : 'तैयार भाग सेव किए जा रहे हैं...'
    }));
  };

  const handleStopSpeak = () => {
    if (ttsSourceNodeRef.current) {
      try { ttsSourceNodeRef.current.stop(); } catch {}
      ttsSourceNodeRef.current = null;
    }
    if (htmlAudioRef.current) {
      try {
        htmlAudioRef.current.pause();
        htmlAudioRef.current.currentTime = 0;
      } catch {}
    }
    setIsSpeaking(false);
  };

  const handleDownloadTtsWav = async () => {
    if (!lastTtsBuffer) return;
    try {
      const activeClone = clonedVoices.find((c) => c.id === selectedAccent);
      const warmthGain = activeClone ? activeClone.warmth : activeArtistObj.warmth;
      const clarityGain = activeClone ? activeClone.clarity : activeArtistObj.clarity;
      const styledBuf = await renderStyledTtsBuffer(
        lastTtsBuffer,
        ttsPitch,
        ttsRate,
        warmthGain,
        clarityGain
      );
      const wavBlob = audioBufferToWav(styledBuf);
      const url = URL.createObjectURL(wavBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `DesiVoice_${selectedAccent}_${selectedVoiceModelId}_${Date.now()}.wav`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(isEnUi ? 'WAV audio downloaded!' : 'WAV ऑडियो डाउनलोड हो गई!', 'success');
    } catch {
      showToast('WAV export error', 'error');
    }
  };

  const handleDownloadTtsMp3 = async () => {
    if (!lastTtsBuffer || isExportingTtsMp3) return;
    setIsExportingTtsMp3(true);
    try {
      const activeClone = clonedVoices.find((c) => c.id === selectedAccent);
      const warmthGain = activeClone ? activeClone.warmth : activeArtistObj.warmth;
      const clarityGain = activeClone ? activeClone.clarity : activeArtistObj.clarity;
      const styledBuf = await renderStyledTtsBuffer(
        lastTtsBuffer,
        ttsPitch,
        ttsRate,
        warmthGain,
        clarityGain
      );
      const mp3Blob = await audioBufferToMp3(styledBuf, mp3Bitrate);
      const url = URL.createObjectURL(mp3Blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `DesiVoice_${selectedAccent}_${selectedVoiceModelId}_${mp3Bitrate}kbps_${Date.now()}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(
        isEnUi
          ? `${mp3Bitrate} kbps Studio MP3 downloaded!`
          : `${mp3Bitrate} kbps Studio HD MP3 डाउनलोड हो गई!`,
        'success'
      );
    } catch (err) {
      showToast(err.message || 'MP3 export failed', 'error');
    } finally {
      setIsExportingTtsMp3(false);
    }
  };

  const processCloneAudioSample = (decodedBuffer, sourceLabel) => {
    setCloneSampleBuffer(decodedBuffer);
    setAudioBuffer(decodedBuffer);
    setAudioSourceLabel(sourceLabel);
    setIsAnalyzingClone(true);
    setScannedVoiceProfile(null);

    setTimeout(() => {
      try {
        const profile = analyzeVoiceSampleDSP(decodedBuffer);
        setScannedVoiceProfile(profile);
        setDetectedPitchFactor(profile.pitch);
        setCloneProgress(100);
        showToast(`Voice Scanned: ${profile.toneLabel}!`, 'success');
      } catch {
        showToast('Could not analyze voice sample.', 'error');
      } finally {
        setIsAnalyzingClone(false);
      }
    }, 600);
  };

  const playRecordedCloneSample = () => {
    if (!cloneSampleBuffer) return;
    const ctx = getAudioContext();
    if (activeSourceNodeRef.current) {
      try { activeSourceNodeRef.current.stop(); } catch {}
    }
    if (isPlayingCloneSample) {
      setIsPlayingCloneSample(false);
      return;
    }
    const src = ctx.createBufferSource();
    src.buffer = cloneSampleBuffer;
    src.connect(ctx.destination);
    activeSourceNodeRef.current = src;
    setIsPlayingCloneSample(true);
    src.onended = () => setIsPlayingCloneSample(false);
    src.start(0);
  };

  const startCloneRecording = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Mic not supported in this browser. Upload an audio file instead.', 'error');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      const ctx = getAudioContext();
      recordedChunksRef.current = [];

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const timeData = new Uint8Array(analyser.fftSize);

      const supportedMime = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg'
      ].find(
        (m) =>
          typeof MediaRecorder !== 'undefined' &&
          MediaRecorder.isTypeSupported &&
          MediaRecorder.isTypeSupported(m)
      );

      const mediaRecorder = supportedMime
        ? new MediaRecorder(stream, { mimeType: supportedMime })
        : new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        clearInterval(cloneTimerRef.current);
        setIsRecordingClone(false);
        setCloneMicLevel(0);

        const blob = new Blob(recordedChunksRef.current, {
          type: supportedMime || 'audio/webm'
        });
        try {
          const arrayBuf = await blob.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arrayBuf);
          if (decoded.duration < 1.2) {
            showToast(
              isEnUi ? 'Sample too short! Please speak for 4–8 seconds.' : 'सैंपल छोटा है! कम से कम 4 सेकंड बोलें।',
              'error'
            );
            return;
          }
          processCloneAudioSample(decoded, `Voice Sample (${Math.round(decoded.duration)}s)`);
        } catch {
          showToast('Recording decode failed. Try uploading audio.', 'error');
        }
      };

      mediaRecorder.start(250);
      setIsRecordingClone(true);
      setCloneProgress(0);

      cloneTimerRef.current = setInterval(() => {
        analyser.getByteTimeDomainData(timeData);
        let peak = 0;
        for (let i = 0; i < timeData.length; i++) {
          const v = Math.abs(timeData[i] - 128);
          if (v > peak) peak = v;
        }
        setCloneMicLevel(Math.min(100, Math.round((peak / 65) * 100)));

        setCloneProgress((prev) => {
          if (prev >= 100) {
            if (mediaRecorder.state === 'recording') mediaRecorder.stop();
            return 100;
          }
          return prev + 2.5;
        });
      }, 250);
    } catch {
      showToast('Mic permission denied! You can upload an audio file instead.', 'error');
    }
  };

  const stopCloneRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  const handleFileUpload = async (e, forClone = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const ctx = getAudioContext();
      const arrayBuf = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf);

      if (forClone) {
        processCloneAudioSample(decoded, file.name);
      } else {
        setAudioBuffer(decoded);
        setAudioSourceLabel(file.name);
        showToast(`"${file.name}" loaded in Editor!`, 'success');
      }
    } catch {
      showToast('Could not decode audio file. Please use WAV, MP3, or M4A.', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const saveClonedProfile = () => {
    if (!hasFullAccess) {
      setShowUpgradeModal(true);
      return;
    }
    if (isAnalyzingClone) {
      showToast(isEnUi ? 'Wait 1 second — still scanning voice Hz...' : '1 सेकंड रुकें — आवाज़ की फ्रीक्वेंसी स्कैन हो रही है...', 'info');
      return;
    }
    if (!scannedVoiceProfile && !cloneSampleBuffer) {
      showToast(
        isEnUi
          ? 'Record a 5-second mic sample or upload audio first!'
          : 'पहले माइक से 5 सेकंड आवाज़ रिकॉर्ड करें या ऑडियो अपलोड करें!',
        'error'
      );
      return;
    }

    const customCount = clonedVoices.filter((c) => c.id !== 'clone-demo').length;
    const trimmed = newCloneName.trim() || `My Clone #${customCount + 1}`;
    const presetObj =
      ACCENT_PRESETS.find((p) => p.id === cloneBaseAccent) || ACCENT_PRESETS[0];

    const profile = scannedVoiceProfile || {
      f0Hz: 130,
      pitch: detectedPitchFactor,
      warmth: 6,
      clarity: 5,
      voiceName: presetObj.voiceName,
      toneLabel: 'Custom Clone',
      customStyle: ''
    };

    const newVoice = {
      id: `clone-${Date.now()}`,
      name: trimmed,
      baseLang: presetObj.langCode,
      accentStyle: cloneBaseAccent,
      voiceName: profile.voiceName || presetObj.voiceName,
      f0Hz: profile.f0Hz,
      toneLabel: profile.toneLabel,
      customStyle: profile.customStyle,
      pitch: profile.pitch,
      rate: presetObj.rate || 1.0,
      warmth: profile.warmth,
      clarity: profile.clarity,
      createdAt: new Date().toLocaleDateString()
    };

    const updatedList = mergeClonedVoicesList([newVoice], clonedVoices);
    setClonedVoices(updatedList);
    try {
      localStorage.setItem('desivoice_cloned_voices_v2', JSON.stringify(updatedList));
    } catch {}
    syncUserToFirestore(userRef.current?.uid, {
      clonedVoices: updatedList.filter((c) => c.id !== 'clone-demo')
    });

    setSelectedAccent(newVoice.id);
    setTtsPitch(newVoice.pitch);
    setTtsRate(newVoice.rate);
    setNewCloneName('');
    setCloneProgress(0);
    setCloneSampleBuffer(null);
    setScannedVoiceProfile(null);
    setCloneMicLevel(0);
    showToast(`"${trimmed}" (${profile.toneLabel}) क्लाउड में सेव हो गई! ✅`, 'success');
    setActiveTab('tts');
  };

  const deleteClonedProfile = (idToRemove, e) => {
    if (e) e.stopPropagation();
    if (previewCacheRef.current[`clone__${idToRemove}`]) {
      delete previewCacheRef.current[`clone__${idToRemove}`];
    }
    const updated = clonedVoices.filter((c) => c.id !== idToRemove);
    setClonedVoices(updated);
    try {
      localStorage.setItem('desivoice_cloned_voices_v2', JSON.stringify(updated));
    } catch {}
    syncUserToFirestore(userRef.current?.uid, {
      clonedVoices: updated.filter((c) => c.id !== 'clone-demo')
    });
    if (selectedAccent === idToRemove) {
      setSelectedAccent('hindi');
    }
  };

  const startEditorRecording = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Mic unavailable. Use Demo Sample or File Upload.', 'error');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = getAudioContext();
      recordedChunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        setIsRecordingEditor(false);
        const blob = new Blob(recordedChunksRef.current, { type: 'audio/webm' });
        try {
          const arr = await blob.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arr);
          setAudioBuffer(decoded);
          setAudioSourceLabel('Live Mic Recording');
          showToast('Recording loaded in Editor!', 'success');
        } catch {
          showToast('Recording decode error', 'error');
        }
      };

      recorder.start();
      setIsRecordingEditor(true);
    } catch {
      showToast('Mic unavailable. Use Demo Sample or File Upload.', 'error');
    }
  };

  const stopEditorRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  };

  const loadDemoVoiceSample = () => {
    const ctx = getAudioContext();
    const duration = 2.6;
    const sampleRate = ctx.sampleRate;
    const buf = ctx.createBuffer(1, sampleRate * duration, sampleRate);
    const data = buf.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
      const t = i / sampleRate;
      const syllableEnv = Math.sin(Math.PI * ((t * 2.2) % 1)) ** 1.5;
      const f0 = 130 + 18 * Math.sin(2 * Math.PI * 1.4 * t);
      const glottal =
        0.5 * Math.sin(2 * Math.PI * f0 * t) +
        0.3 * Math.sin(2 * Math.PI * f0 * 2 * t) +
        0.18 * Math.sin(2 * Math.PI * f0 * 3 * t) +
        0.1 * Math.sin(2 * Math.PI * 720 * t) +
        0.06 * Math.sin(2 * Math.PI * 2400 * t);
      data[i] = glottal * syllableEnv * 0.6;
    }

    setAudioBuffer(buf);
    setAudioSourceLabel('Demo Vocal Sample');
  };

  const buildAudioGraph = (ctx, buffer, destination) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = fx.pitchRate;

    const bassFilter = ctx.createBiquadFilter();
    bassFilter.type = 'lowshelf';
    bassFilter.frequency.value = 140;
    bassFilter.gain.value = fx.bass;

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'peaking';
    warmthFilter.frequency.value = 550;
    warmthFilter.Q.value = 1.0;
    warmthFilter.gain.value = fx.warmth;

    const clarityFilter = ctx.createBiquadFilter();
    clarityFilter.type = 'highshelf';
    clarityFilter.frequency.value = 3200;
    clarityFilter.gain.value = fx.clarity;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = fx.compressor ? -22 : 0;
    compressor.knee.value = 25;
    compressor.ratio.value = fx.compressor ? 4.5 : 1;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.2;

    const dryGain = ctx.createGain();
    dryGain.gain.value = 1.0;

    const delayNode = ctx.createDelay();
    delayNode.delayTime.value = 0.14;

    const feedbackGain = ctx.createGain();
    feedbackGain.gain.value = fx.echo * 0.45;

    const wetGain = ctx.createGain();
    wetGain.gain.value = fx.echo;

    source.connect(bassFilter);
    bassFilter.connect(warmthFilter);
    warmthFilter.connect(clarityFilter);
    clarityFilter.connect(compressor);

    compressor.connect(dryGain);
    dryGain.connect(destination);

    if (fx.echo > 0.01) {
      compressor.connect(delayNode);
      delayNode.connect(feedbackGain);
      feedbackGain.connect(delayNode);
      delayNode.connect(wetGain);
      wetGain.connect(destination);
    }

    return source;
  };

  const playEditedAudio = () => {
    if (!audioBuffer) {
      showToast('Record or upload audio first!', 'error');
      return;
    }
    stopEditedAudio();
    const ctx = getAudioContext();
    const source = buildAudioGraph(ctx, audioBuffer, ctx.destination);
    activeSourceNodeRef.current = source;
    setIsPlayingEdited(true);

    source.onended = () => {
      setIsPlayingEdited(false);
    };
    source.start(0);
  };

  const stopEditedAudio = () => {
    if (activeSourceNodeRef.current) {
      try { activeSourceNodeRef.current.stop(); } catch {}
      activeSourceNodeRef.current = null;
    }
    setIsPlayingEdited(false);
  };

  const downloadEnhancedWav = async () => {
    if (!audioBuffer) return;
    setIsExporting(true);
    try {
      const outLength =
        Math.ceil(audioBuffer.length / fx.pitchRate) +
        Math.floor(audioBuffer.sampleRate * 0.5);
      const offlineCtx = new OfflineAudioContext(
        audioBuffer.numberOfChannels,
        outLength,
        audioBuffer.sampleRate
      );

      const source = buildAudioGraph(offlineCtx, audioBuffer, offlineCtx.destination);
      source.start(0);

      const renderedBuffer = await offlineCtx.startRendering();
      const wavBlob = audioBufferToWav(renderedBuffer);
      const url = URL.createObjectURL(wavBlob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `DesiVoice_Enhanced_${Date.now()}.wav`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      showToast('WAV export error', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const downloadEnhancedMp3 = async () => {
    if (!audioBuffer || isExportingEditorMp3) return;
    setIsExportingEditorMp3(true);
    try {
      const outLength =
        Math.ceil(audioBuffer.length / fx.pitchRate) +
        Math.floor(audioBuffer.sampleRate * 0.5);
      const offlineCtx = new OfflineAudioContext(
        audioBuffer.numberOfChannels,
        outLength,
        audioBuffer.sampleRate
      );

      const source = buildAudioGraph(offlineCtx, audioBuffer, offlineCtx.destination);
      source.start(0);

      const renderedBuffer = await offlineCtx.startRendering();
      const mp3Blob = await audioBufferToMp3(renderedBuffer, 320);
      const url = URL.createObjectURL(mp3Blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `DesiVoice_Enhanced_320kbps_${Date.now()}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('320 kbps Studio HD MP3 Downloaded!', 'success');
    } catch (err) {
      showToast(err.message || 'MP3 export error', 'error');
    } finally {
      setIsExportingEditorMp3(false);
    }
  };

  const applyEditorPreset = (presetName) => {
    const presets = {
      podcast: { pitchRate: 0.98, bass: 6, clarity: 7, warmth: 4, echo: 0.04, compressor: true },
      haryanviBass: { pitchRate: 0.9, bass: 10, clarity: 4, warmth: 6, echo: 0.06, compressor: true },
      punjabiFolk: { pitchRate: 1.04, bass: 5, clarity: 9, warmth: 3, echo: 0.14, compressor: true },
      clean: { pitchRate: 1.0, bass: 2, clarity: 5, warmth: 1, echo: 0.0, compressor: true }
    };
    if (presets[presetName]) {
      setFx(presets[presetName]);
      showToast('Studio Preset Applied!', 'success');
    }
  };

  const filteredAccents =
    regionFilter === 'all'
      ? ACCENT_PRESETS
      : ACCENT_PRESETS.filter((a) => a.region === regionFilter);

  const activePresetObj = ACCENT_PRESETS.find((p) => p.id === selectedAccent);
  const isClonedActive = clonedVoices.some((c) => c.id === selectedAccent);
  const clonePresetObj =
    ACCENT_PRESETS.find((p) => p.id === cloneBaseAccent) || ACCENT_PRESETS[0];

  const estimatedChunks = splitStoryIntoSmartChunks(ttsText, chunkSizeLimit).length;
  const currentUiLangObj = UI_LANGUAGES.find((l) => l.id === uiLang) || UI_LANGUAGES[0];
  const personalKeyCount = extractCleanApiKeys(customApiKey).length;

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50 select-none">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-2xl shadow-orange-500/30 animate-pulse">
          <Radio className="w-11 h-11 text-white" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
          DesiVoice AI
          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-lg font-bold">
            5.0
          </span>
        </h1>
        <p className="mt-1 text-xs text-slate-400">32 Languages • 160 AI Voices • Cloud Locked</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex justify-center items-start sm:py-6 font-sans overscroll-none selection:bg-amber-500 selection:text-slate-950">
      <div className="w-full max-w-md min-h-screen bg-slate-900 sm:rounded-[2.5rem] sm:border-[6px] sm:border-slate-800 shadow-2xl flex flex-col justify-between relative overflow-hidden">
        <div>
          <div className="bg-slate-950/90 px-4 pt-2.5 pb-2 flex items-center justify-between gap-2 text-xs text-slate-400 select-none">
            <span className="font-medium flex items-center gap-1.5 shrink-0">
              <Smartphone className="w-3.5 h-3.5 text-amber-400" /> Bharat Voice
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button
                onClick={handleInstallApp}
                className="px-2 py-0.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-[10px] flex items-center gap-1 shadow shrink-0"
              >
                <Download className="w-3 h-3" /> Install
              </button>

              {user ? (
                <button
                  onClick={handleLogout}
                  title={user.email || 'Logout'}
                  className="px-2 py-0.5 rounded-xl bg-slate-800 hover:bg-rose-600/80 border border-slate-700 text-white font-bold text-[10px] flex items-center gap-1 shrink-0"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="user" className="w-3.5 h-3.5 rounded-full" />
                  ) : null}
                  <span className="max-w-[50px] truncate">{user.displayName?.split(' ')[0] || 'User'}</span>
                </button>
              ) : (
                <button
                  onClick={handleGoogleLogin}
                  disabled={isLoggingIn}
                  className="px-2.5 py-0.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-extrabold text-[10px] flex items-center gap-1 shadow shrink-0 disabled:opacity-60"
                >
                  {isLoggingIn ? '...' : 'Login'}
                </button>
              )}

              {isAdminUnlocked ? (
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-extrabold flex items-center gap-1 shrink-0"
                >
                  <ShieldCheck className="w-3 h-3" /> VIP
                </button>
              ) : hasActivePaidPlan ? (
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-[10px] font-extrabold flex items-center gap-1 shadow shrink-0"
                >
                  <Crown className="w-3 h-3" /> PRO: {remainingMinutes}m
                </button>
              ) : (
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[10px] font-extrabold flex items-center gap-1 shadow shrink-0"
                >
                  <Crown className="w-3 h-3" /> {ui.freeBadge}: {remainingMinutes}m
                </button>
              )}
            </div>
          </div>

          <header className="px-4 py-3 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border-b border-slate-800/80 flex items-center justify-between gap-2 select-none">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-600/25 shrink-0">
                <Radio className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-1.5">
                  DesiVoice AI
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-md font-semibold">
                    BHARAT 5.0
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400 line-clamp-1">{ui.subtitle}</p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('settings')}
              className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-amber-300 flex items-center gap-1.5 shrink-0"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{currentUiLangObj.name}</span>
              <Settings className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </header>
        </div>

        {toast && (
          <div className="mx-4 mt-2 px-4 py-2.5 rounded-2xl bg-slate-800/95 border border-slate-700 shadow-xl flex items-center gap-2.5 text-xs z-50">
            <Sparkles
              className={`w-4 h-4 shrink-0 ${
                toast.type === 'error'
                  ? 'text-rose-400'
                  : toast.type === 'success'
                  ? 'text-emerald-400'
                  : 'text-amber-400'
              }`}
            />
            <span className="text-slate-100 leading-snug">{toast.msg}</span>
          </div>
        )}

        <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {activeTab === 'tts' && (
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-amber-400" /> {ui.step1}
                  </label>
                  <button
                    onClick={() => setActiveTab('clone')}
                    className="text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> {ui.tabClone}
                  </button>
                </div>

                <div className="flex gap-1.5 overflow-x-auto pb-2 mb-1.5">
                  {REGION_FILTERS.map((rf) => (
                    <button
                      key={rf.id}
                      onClick={() => setRegionFilter(rf.id)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap border transition-all ${
                        regionFilter === rf.id
                          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                          : 'bg-slate-800/60 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {rf.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {filteredAccents.map((accent) => {
                    const isSelected = selectedAccent === accent.id;
                    const isLocked = !hasFullAccess && !FREE_ALLOWED_ACCENTS.includes(accent.id);
                    return (
                      <button
                        key={accent.id}
                        onClick={() => handleSelectVoiceCard(accent.id, false, true)}
                        className={`p-2.5 rounded-2xl border text-left transition-all relative overflow-hidden ${
                          isSelected
                            ? 'bg-slate-800 border-amber-500 shadow-lg shadow-amber-500/10'
                            : 'bg-slate-800/40 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span
                            className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r ${accent.color} text-white`}
                          >
                            {accent.badge}
                          </span>
                          {isLocked ? (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold flex items-center gap-0.5">
                              <Lock className="w-2.5 h-2.5" /> PRO
                            </span>
                          ) : (
                            isSelected && <span className="w-2 h-2 rounded-full bg-amber-400" />
                          )}
                        </div>
                        <div className="font-bold text-xs text-white leading-tight">
                          {accent.name}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                          {accent.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between gap-1">
                  <label className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" /> {ui.voiceModelTitle}
                  </label>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold shrink-0">
                    {activePresetObj ? activePresetObj.name.split(' ')[0] : 'Custom'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-1.5">
                  {VOICE_ARTIST_MODELS.map((artist) => {
                    const isArtistSelected = !isClonedActive && selectedVoiceModelId === artist.id;
                    const isThisLoading = previewLoadingId === artist.id;
                    const isThisPlaying = previewPlayingId === artist.id;

                    return (
                      <div
                        key={artist.id}
                        onClick={() => handleSelectArtistModel(artist)}
                        className={`cursor-pointer p-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-all ${
                          isArtistSelected
                            ? 'bg-slate-800 border-amber-500 shadow-md shadow-amber-500/10'
                            : 'bg-slate-950/60 border-slate-800/90 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${artist.avatarBg} flex items-center justify-center text-white font-extrabold text-xs shrink-0 shadow relative`}
                          >
                            {artist.gender === 'male' ? '♂' : '♀'}
                            {isArtistSelected && (
                              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 border-2 border-slate-900" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-white truncate">
                                {isEnUi ? artist.nameEn : artist.nameHi}
                              </span>
                              <span
                                className={`text-[9px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                                  artist.gender === 'male'
                                    ? 'bg-sky-500/20 text-sky-300'
                                    : 'bg-pink-500/20 text-pink-300'
                                }`}
                              >
                                {isEnUi ? artist.tagEn : artist.tagHi}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-400 truncate mt-0.5">
                              {isEnUi ? artist.descEn : artist.descHi}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => handlePreviewArtistVoice(artist, e)}
                          disabled={isThisLoading}
                          className={`px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold flex items-center gap-1 shrink-0 transition-all border ${
                            isThisPlaying
                              ? 'bg-rose-600 text-white border-rose-500 shadow'
                              : isArtistSelected
                              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400 shadow'
                              : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700'
                          }`}
                        >
                          {isThisLoading ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" /> ...
                            </>
                          ) : isThisPlaying ? (
                            <>
                              <Square className="w-2.5 h-2.5 fill-current" /> {ui.previewStop}
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3 fill-current" /> {ui.previewBtn}
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {clonedVoices.length > 0 && (
                  <div className="pt-2 border-t border-slate-800">
                    <p className="text-[11px] text-slate-400 mb-1.5 flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-400" /> {ui.clonedSavedLabel}
                    </p>
                    <div className="space-y-1.5">
                      {clonedVoices.map((cv) => {
                        const isSelected = selectedAccent === cv.id;
                        const isThisLoading = previewLoadingId === cv.id;
                        const isThisPlaying = previewPlayingId === cv.id;
                        const isCloneLocked = !hasFullAccess && cv.id !== 'clone-demo';
                        return (
                          <div
                            key={cv.id}
                            onClick={() => handleSelectVoiceCard(cv.id, true)}
                            className={`cursor-pointer px-3 py-2 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                              isSelected
                                ? 'bg-emerald-950/40 border-emerald-500 text-white'
                                : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 font-bold text-xs shrink-0">
                                {isCloneLocked ? <Lock className="w-3.5 h-3.5 text-amber-300" /> : 'AI'}
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold truncate">{cv.name}</div>
                                <div className="text-[10px] text-slate-400 truncate">
                                  {cv.toneLabel || `Style: ${cv.accentStyle}`} • Pitch: {cv.pitch}x
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={(e) => handlePreviewClonedVoice(cv, e)}
                                disabled={isThisLoading}
                                className={`px-2 py-1 rounded-lg text-[10px] font-extrabold flex items-center gap-1 border ${
                                  isThisPlaying
                                    ? 'bg-rose-600 text-white border-rose-500'
                                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-emerald-400'
                                }`}
                              >
                                {isThisLoading ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : isThisPlaying ? (
                                  <>
                                    <Square className="w-2.5 h-2.5 fill-current" /> Stop
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-2.5 h-2.5 fill-current" /> सुनें
                                  </>
                                )}
                              </button>
                              {cv.id !== 'clone-demo' && (
                                <button
                                  onClick={(e) => deleteClonedProfile(cv.id, e)}
                                  className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {ui.step2}
                  </label>
                  {activePresetObj && (
                    <button
                      onClick={() => {
                        setTtsText(activePresetObj.sample);
                        setResumeState(null);
                      }}
                      className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-medium"
                    >
                      ✨ {ui.sample}
                    </button>
                  )}
                </div>

                <div className="relative">
                  <textarea
                    rows={5}
                    value={ttsText}
                    onChange={(e) => {
                      setTtsText(e.target.value);
                      setResumeState(null);
                    }}
                    placeholder={ui.placeholder}
                    className="w-full rounded-2xl bg-slate-950/90 border border-slate-800 focus:border-amber-500 focus:outline-none p-3.5 pb-8 text-sm text-slate-100 placeholder-slate-500 resize-y leading-relaxed"
                  />
                  <div className="absolute bottom-2.5 left-3.5 right-3 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <FileAudio className="w-3 h-3 text-amber-400" />
                      {ttsText.trim().length} {ui.chars}
                      {estimatedChunks > 1 && (
                        <span className="text-emerald-400 font-semibold">
                          • {estimatedChunks} {ui.partsFast}
                        </span>
                      )}
                    </span>
                    {ttsText && (
                      <button
                        onClick={() => {
                          setTtsText('');
                          setResumeState(null);
                        }}
                        className="text-slate-400 hover:text-rose-400 flex items-center gap-1 bg-slate-900/95 px-2 py-0.5 rounded-md border border-slate-800"
                      >
                        <Trash2 className="w-3 h-3" /> {ui.clear}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <Wand2 className="w-3.5 h-3.5 text-amber-400" /> {ui.dialectTitle}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {ui.dialectSub}
                    </p>
                  </div>
                  <button
                    onClick={() => setDialectFlavor(!dialectFlavor)}
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                      dialectFlavor ? 'bg-amber-500' : 'bg-slate-700'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        dialectFlavor ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1 border-t border-slate-800">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                      <span>{ui.pitch}</span>
                      <span className="text-amber-400 font-semibold">{ttsPitch}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.75"
                      max="1.25"
                      step="0.02"
                      value={ttsPitch}
                      onChange={(e) => setTtsPitch(parseFloat(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                      <span>{ui.speed}</span>
                      <span className="text-amber-400 font-semibold">{ttsRate}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.75"
                      max="1.3"
                      step="0.02"
                      value={ttsRate}
                      onChange={(e) => setTtsRate(parseFloat(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                {inlineError && !isGeneratingTts && (
                  <div className="p-3 rounded-2xl bg-rose-950/60 border border-rose-500/50 text-xs text-rose-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="font-bold text-rose-300">Error Details:</div>
                      <div className="text-[11px] break-all">{inlineError}</div>
                      <button
                        onClick={() => setActiveTab('settings')}
                        className="text-[11px] text-amber-300 underline font-semibold"
                      >
                        Go to Settings → Check API Keys
                      </button>
                    </div>
                  </div>
                )}

                {isGeneratingTts && (
                  <div className="p-3.5 rounded-2xl bg-slate-950 border border-amber-500/40 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-amber-300 font-semibold flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        {chunkProgress.status}
                      </span>
                      {chunkProgress.total > 1 && (
                        <span className="text-emerald-400 font-bold text-[11px]">
                          {Math.round((chunkProgress.current / chunkProgress.total) * 100)}%
                        </span>
                      )}
                    </div>
                    {chunkProgress.total > 1 && (
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
                          style={{
                            width: `${Math.round(
                              (chunkProgress.current / chunkProgress.total) * 100
                            )}%`
                          }}
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-0.5">
                      <span className="text-[10px] text-slate-400">{ui.autoSaveNote}</span>
                      {chunkProgress.current >= 1 && (
                        <button
                          onClick={handleCancelLongGeneration}
                          className="text-[10px] px-2.5 py-1 rounded-lg bg-rose-600/20 text-rose-300 border border-rose-500/40 font-semibold"
                        >
                          {ui.stopAndSave}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {resumeState && !isGeneratingTts && (
                  <div className="p-3 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 flex items-center justify-between gap-2">
                    <div className="text-xs">
                      <div className="font-bold text-emerald-300">
                        ✅ {resumeState.nextIndex} / {resumeState.chunkObjects.length} Saved!
                      </div>
                      <div className="text-[10px] text-slate-300">{ui.resumeReady}</div>
                    </div>
                    <button
                      onClick={() => handleSpeak(true)}
                      className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shrink-0 shadow-md"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Resume
                    </button>
                  </div>
                )}

                <div className="flex gap-2.5">
                  {isGeneratingTts ? (
                    <button
                      disabled
                      className="flex-1 py-3.5 px-5 rounded-2xl bg-amber-500/70 text-slate-950 font-bold text-sm shadow-lg flex items-center justify-center gap-2 cursor-wait"
                    >
                      <Loader2 className="w-5 h-5 animate-spin" /> AI Voice...
                    </button>
                  ) : !isSpeaking ? (
                    <button
                      onClick={() => handleSpeak(false)}
                      className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                    >
                      <Volume2 className="w-5 h-5" />
                      {estimatedChunks > 1
                        ? `${ui.makeFullStory} (${estimatedChunks})`
                        : ui.speakNow}
                    </button>
                  ) : (
                    <button
                      onClick={handleStopSpeak}
                      className="flex-1 py-3.5 px-5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg shadow-rose-600/25 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                    >
                      <Square className="w-4 h-4 fill-current" /> {ui.stopSpeak}
                    </button>
                  )}
                </div>

                {lastTtsBuffer && !isGeneratingTts && (
                  <div className="space-y-2 pt-1">
                    {ttsAudioUrl && (
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                        <div className="text-[10px] text-emerald-400 font-semibold flex items-center justify-between">
                          <span>
                            🔊 Studio Audio ({Math.round(lastTtsBuffer.duration)}s)
                          </span>
                          <span>{audioSourceLabel}</span>
                        </div>
                        <audio
                          ref={htmlAudioRef}
                          controls
                          src={ttsAudioUrl}
                          className="w-full h-9"
                        />
                        <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-[10px]">
                          <span className="text-slate-400 font-medium">MP3 Export Quality:</span>
                          <div className="flex gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                            <button
                              type="button"
                              onClick={() => setMp3Bitrate(320)}
                              className={`px-2 py-0.5 rounded-md font-extrabold transition-all ${
                                mp3Bitrate === 320
                                  ? 'bg-emerald-500 text-slate-950'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              320 kbps Studio HD
                            </button>
                            <button
                              type="button"
                              onClick={() => setMp3Bitrate(128)}
                              className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                                mp3Bitrate === 128
                                  ? 'bg-amber-500 text-slate-950'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              128 kbps Lite
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={handleDownloadTtsMp3}
                        disabled={isExportingTtsMp3}
                        className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md disabled:opacity-60"
                      >
                        {isExportingTtsMp3 ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> {mp3Bitrate}k MP3...
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" /> {ui.saveMp3} ({mp3Bitrate}k)
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleDownloadTtsWav}
                        className="py-2.5 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-xs font-bold text-amber-300 flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" /> {ui.saveWav}
                      </button>
                      <button
                        onClick={() =>
                          playTtsAudioBuffer(
                            lastTtsBuffer,
                            clonedVoices.find((c) => c.id === selectedAccent) || null
                          )
                        }
                        className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-emerald-300 flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" /> {ui.playAgain}
                      </button>
                      <button
                        onClick={() => {
                          handleStopSpeak();
                          setActiveTab('editor');
                        }}
                        className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-sky-300 flex items-center justify-center gap-1.5"
                      >
                        <Sliders className="w-3.5 h-3.5" /> {ui.editVoice}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'clone' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-800/50">
                <h2 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> {ui.cloneBannerTitle}
                </h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {ui.cloneBannerDesc}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2.5">
                <label className="text-xs font-semibold text-slate-300 block">
                  {ui.cloneStep1}
                </label>
                <select
                  value={cloneBaseAccent}
                  onChange={(e) => setCloneBaseAccent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:border-emerald-500 focus:outline-none"
                >
                  {ACCENT_PRESETS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3 text-center">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  {ui.cloneStep2}
                </p>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-amber-300 font-medium leading-relaxed">
                  "{clonePresetObj.sample}"
                </div>

                {isRecordingClone && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-[10px] text-emerald-300 font-semibold">
                      <span>🎙️ Live Mic: {cloneMicLevel}%</span>
                      <span>{Math.round(cloneProgress / 10)}s / 10s</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                      <div
                        className="bg-gradient-to-r from-emerald-400 to-amber-400 h-full transition-all duration-150"
                        style={{ width: `${Math.max(8, cloneMicLevel)}%` }}
                      />
                    </div>
                  </div>
                )}

                {!isRecordingClone && cloneProgress > 0 && (
                  <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div
                      className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full transition-all duration-300"
                      style={{ width: `${cloneProgress}%` }}
                    />
                  </div>
                )}

                {isAnalyzingClone && (
                  <div className="text-xs text-emerald-400 flex items-center justify-center gap-2 py-1">
                    <RefreshCw className="w-4 h-4 animate-spin" /> {ui.cloneScanning}
                  </div>
                )}

                <div className="flex gap-2.5 justify-center pt-1">
                  {!isRecordingClone ? (
                    <button
                      onClick={startCloneRecording}
                      className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                    >
                      <Mic className="w-4 h-4" /> {ui.cloneRecordBtn}
                    </button>
                  ) : (
                    <button
                      onClick={stopCloneRecording}
                      className="flex-1 py-3 px-4 rounded-xl bg-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 animate-pulse"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" /> {ui.cloneStopBtn}
                    </button>
                  )}

                  <label className="py-3 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                    <Upload className="w-4 h-4 text-amber-400" /> {ui.cloneUploadBtn}
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={(e) => handleFileUpload(e, true)}
                      className="hidden"
                    />
                  </label>
                </div>

                {cloneSampleBuffer && !isRecordingClone && (
                  <div className="p-3 rounded-xl bg-slate-950/90 border border-emerald-500/30 flex items-center justify-between gap-2 text-left">
                    <div>
                      <div className="text-xs font-bold text-emerald-300">
                        {isAnalyzingClone
                          ? '⏳ Scanning...'
                          : `✅ ${scannedVoiceProfile ? scannedVoiceProfile.toneLabel : 'Sample Ready'}`}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Base: {scannedVoiceProfile?.voiceName || 'Charon'} • Warmth: +{scannedVoiceProfile?.warmth || 6}dB • Pitch: {detectedPitchFactor}x
                      </div>
                    </div>
                    <button
                      onClick={playRecordedCloneSample}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-amber-300 flex items-center gap-1 shrink-0"
                    >
                      {isPlayingCloneSample ? (
                        <>
                          <Square className="w-3 h-3 fill-current" /> Stop
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-current" /> {ui.clonePlaySample}
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-300">
                    {ui.cloneStep3}
                  </label>
                  <span className="text-[11px] text-emerald-400 font-medium">
                    Fine Pitch: {detectedPitchFactor}x
                  </span>
                </div>

                <input
                  type="text"
                  value={newCloneName}
                  onChange={(e) => setNewCloneName(e.target.value)}
                  placeholder={ui.cloneNamePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:outline-none text-xs text-white"
                />

                <button
                  onClick={saveClonedProfile}
                  disabled={isAnalyzingClone}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isAnalyzingClone ? ui.cloneScanning : ui.cloneSaveBtn}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'editor' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Sliders className="w-4 h-4 text-amber-400" /> {ui.editorTitle}
                    </h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {ui.editorLoaded}: <span className="text-amber-300 font-medium">{audioSourceLabel}</span>
                    </p>
                  </div>
                  <button
                    onClick={loadDemoVoiceSample}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-amber-300 hover:bg-slate-800"
                  >
                    Demo Sample
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {!isRecordingEditor ? (
                    <button
                      onClick={startEditorRecording}
                      className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Mic className="w-4 h-4" /> {ui.editorRecordBtn}
                    </button>
                  ) : (
                    <button
                      onClick={stopEditorRecording}
                      className="py-2.5 px-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 animate-pulse"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" /> {ui.editorStopRecBtn}
                    </button>
                  )}

                  <label className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                    <Upload className="w-4 h-4 text-emerald-400" /> {ui.editorOpenFile}
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={(e) => handleFileUpload(e, false)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                  {ui.editorPresetsLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => applyEditorPreset('podcast')}
                    className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-left"
                  >
                    <div className="text-xs font-bold text-amber-300">🎙️ HD Studio Podcast</div>
                    <div className="text-[10px] text-slate-400">Crisp & professional narrator</div>
                  </button>
                  <button
                    onClick={() => applyEditorPreset('haryanviBass')}
                    className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-left"
                  >
                    <div className="text-xs font-bold text-orange-400">🔥 Heavy Desi Bass</div>
                    <div className="text-[10px] text-slate-400">Deep mass storytelling tone</div>
                  </button>
                  <button
                    onClick={() => applyEditorPreset('punjabiFolk')}
                    className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-left"
                  >
                    <div className="text-xs font-bold text-emerald-400">🎵 Folk Vocal Shine</div>
                    <div className="text-[10px] text-slate-400">High clarity + subtle echo</div>
                  </button>
                  <button
                    onClick={() => applyEditorPreset('clean')}
                    className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-left"
                  >
                    <div className="text-xs font-bold text-sky-400">✨ Natural Clean</div>
                    <div className="text-[10px] text-slate-400">Zero echo clean voice</div>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Music className="w-3.5 h-3.5 text-amber-400" /> {ui.editorMixerTitle}
                  </span>
                  <button
                    onClick={() =>
                      setFx({
                        pitchRate: 1.0,
                        bass: 0,
                        clarity: 0,
                        warmth: 0,
                        echo: 0,
                        compressor: true
                      })
                    }
                    className="text-[10px] text-slate-400 hover:text-white underline"
                  >
                    Reset
                  </button>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{ui.editorPitchLabel}</span>
                    <span className="text-amber-400 font-semibold">{fx.pitchRate}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.75"
                    max="1.3"
                    step="0.01"
                    value={fx.pitchRate}
                    onChange={(e) => setFx({ ...fx, pitchRate: parseFloat(e.target.value) })}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{ui.editorBassLabel}</span>
                    <span className="text-amber-400 font-semibold">
                      {fx.bass >= 0 ? `+${fx.bass}` : fx.bass} dB
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-8"
                    max="15"
                    step="1"
                    value={fx.bass}
                    onChange={(e) => setFx({ ...fx, bass: parseInt(e.target.value, 10) })}
                    className="w-full accent-amber-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{ui.editorClarityLabel}</span>
                    <span className="text-emerald-400 font-semibold">
                      {fx.clarity >= 0 ? `+${fx.clarity}` : fx.clarity} dB
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-8"
                    max="15"
                    step="1"
                    value={fx.clarity}
                    onChange={(e) => setFx({ ...fx, clarity: parseInt(e.target.value, 10) })}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{ui.editorEchoLabel}</span>
                    <span className="text-sky-400 font-semibold">{Math.round(fx.echo * 200)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="0.45"
                    step="0.01"
                    value={fx.echo}
                    onChange={(e) => setFx({ ...fx, echo: parseFloat(e.target.value) })}
                    className="w-full accent-sky-500"
                  />
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                  <span className="text-xs text-slate-300">{ui.editorCompLabel}</span>
                  <button
                    onClick={() => setFx({ ...fx, compressor: !fx.compressor })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      fx.compressor
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-900 text-slate-500 border border-slate-800'
                    }`}
                  >
                    {fx.compressor ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex gap-2">
                  {!isPlayingEdited ? (
                    <button
                      onClick={playEditedAudio}
                      className="flex-1 py-3.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/20"
                    >
                      <Play className="w-4 h-4 fill-current" /> {ui.editorPlayBtn}
                    </button>
                  ) : (
                    <button
                      onClick={stopEditedAudio}
                      className="flex-1 py-3.5 px-4 rounded-2xl bg-rose-600 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" /> {ui.stopSpeak}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={downloadEnhancedMp3}
                    disabled={isExportingEditorMp3}
                    className="py-3 px-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg disabled:opacity-50"
                  >
                    {isExportingEditorMp3 ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> 320k MP3...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" /> {ui.editorMp3Btn}
                      </>
                    )}
                  </button>

                  <button
                    onClick={downloadEnhancedWav}
                    disabled={isExporting}
                    className="py-3 px-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" /> {isExporting ? 'WAV...' : ui.editorWavBtn}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-950/50 to-slate-900 border border-amber-700/40">
                <h2 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                  <Settings className="w-4 h-4" /> {ui.settingsTitle}
                </h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {ui.settingsDesc}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700 text-xs flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-white">
                    {isAdminUnlocked
                      ? '👑 Admin VIP (Unlimited)'
                      : hasActivePaidPlan
                      ? `✅ Active Plan: ${activePlanId.toUpperCase()}`
                      : '🎁 Free Trial Plan'}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {isAdminUnlocked
                      ? 'No minute limit'
                      : `Used: ${minutesUsed} min • Remaining: ${remainingMinutes} min`}
                  </div>
                </div>
                <span className="text-[10px] px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold">
                  {user ? 'Cloud Synced' : 'Guest Mode'}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2.5">
                <label className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-amber-400" /> {ui.uiLangLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {UI_LANGUAGES.map((lang) => {
                    const active = uiLang === lang.id;
                    return (
                      <button
                        key={lang.id}
                        onClick={() => handleChangeUiLang(lang.id)}
                        className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                          active
                            ? 'bg-amber-500/20 border-amber-500 text-white shadow-md'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-bold">{lang.name}</div>
                          <div className="text-[10px] text-slate-400">{lang.sub}</div>
                        </div>
                        {active && <Check className="w-4 h-4 text-amber-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2.5">
                <label className="text-xs font-bold text-white flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" /> {ui.serverCheckTitle}
                </label>
                <button
                  onClick={handleCheckServerKeys}
                  disabled={isCheckingServerKeys}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2"
                >
                  {isCheckingServerKeys ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Checking...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> {ui.serverCheckBtn}
                    </>
                  )}
                </button>
                {serverKeyStatus && (
                  <div
                    className={`p-2.5 rounded-xl text-xs border ${
                      serverKeyStatus.ok
                        ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                        : 'bg-rose-950/50 border-rose-500/40 text-rose-300'
                    }`}
                  >
                    {serverKeyStatus.ok ? (
                      <div>
                        <div className="font-bold">
                          ✅ Server Loaded {serverKeyStatus.totalKeys} Gemini Keys!
                        </div>
                        <div className="text-[10px] text-slate-300 mt-1">
                          {serverKeyStatus.maskedKeys.join(' • ')}
                        </div>
                      </div>
                    ) : (
                      <div>❌ {serverKeyStatus.error}</div>
                    )}
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2">
                <label className="text-xs font-bold text-white flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-emerald-400" /> {ui.apiKeyLabel}
                </label>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {ui.apiKeyHint}
                </p>
                <textarea
                  rows={2}
                  value={customApiKey}
                  onChange={(e) => handleSaveCustomKey(e.target.value)}
                  placeholder="AQ..., AQ... (Leave empty to use Vercel Server Keys)"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:outline-none text-xs text-white resize-y"
                />
                {personalKeyCount > 0 && (
                  <div className="flex items-center justify-between text-[11px] text-emerald-400 pt-1">
                    <span>✅ {personalKeyCount} Personal Keys Active!</span>
                    <button
                      onClick={() => handleSaveCustomKey('')}
                      className="text-rose-400 underline"
                    >
                      Clear (Use Server Keys)
                    </button>
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2">
                <label className="text-xs font-bold text-white block">
                  {ui.chunkModeLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setChunkSizeLimit(850)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold ${
                      chunkSizeLimit === 850
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    ⚡ Smooth Sentence (850c)
                  </button>
                  <button
                    onClick={() => setChunkSizeLimit(1150)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold ${
                      chunkSizeLimit === 1150
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    🚀 Long Paragraph (1150c)
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowUpgradeModal(true)}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/50 text-xs font-extrabold text-amber-300 flex items-center justify-center gap-2"
              >
                <Crown className="w-4 h-4" /> Preview PRO Pricing Screen (₹99 / ₹199 / ₹499 / ₹999)
              </button>

              <button
                onClick={handleForceCacheRefresh}
                className="w-full py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-amber-300 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> {ui.cacheResetBtn}
              </button>

              <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-amber-500/30 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> {ui.adminBoxTitle}
                  </span>
                  {isAdminUnlocked && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                      ACTIVE
                    </span>
                  )}
                </div>
                {!isAdminUnlocked ? (
                  <div className="flex gap-2">
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={6}
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder={ui.adminPinPlaceholder}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:border-amber-500 focus:outline-none"
                    />
                    <button
                      onClick={handleUnlockPin}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs"
                    >
                      Unlock
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-[11px] text-slate-300">
                    <span>{ui.adminActiveMsg}</span>
                    <button
                      onClick={handleLockAdminMode}
                      className="text-rose-400 underline font-semibold shrink-0 ml-2"
                    >
                      {ui.adminTestFreeBtn}
                    </button>
                  </div>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2.5">
                <label className="text-xs font-bold text-white flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-sky-400" /> Legal Policies & Support (KYC)
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setActiveLegalPage('privacy')}
                    className="py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 font-semibold text-left"
                  >
                    🔒 Privacy Policy
                  </button>
                  <button
                    onClick={() => setActiveLegalPage('terms')}
                    className="py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 font-semibold text-left"
                  >
                    📜 Terms & Conditions
                  </button>
                  <button
                    onClick={() => setActiveLegalPage('refund')}
                    className="py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 font-semibold text-left"
                  >
                    💸 Refund Policy
                  </button>
                  <button
                    onClick={() => setActiveLegalPage('contact')}
                    className="py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 font-semibold text-left"
                  >
                    📧 Contact Us
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-2.5 text-[11px] text-slate-400">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{ui.bottomTip}</span>
          </div>

          <footer className="pt-2 pb-1 text-center space-y-1.5 border-t border-slate-800/70">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-slate-400">
              <button onClick={() => setActiveLegalPage('privacy')} className="hover:text-amber-300 underline">
                Privacy Policy
              </button>
              <button onClick={() => setActiveLegalPage('terms')} className="hover:text-amber-300 underline">
                Terms
              </button>
              <button onClick={() => setActiveLegalPage('refund')} className="hover:text-amber-300 underline">
                Refund Policy
              </button>
              <button onClick={() => setActiveLegalPage('contact')} className="hover:text-amber-300 underline">
                Contact Us
              </button>
            </div>
            <p className="text-[10px] text-slate-500">
              © 2026 DesiVoice AI • {SUPPORT_EMAIL}
            </p>
          </footer>
        </main>

        <nav className="bg-slate-950/95 border-t border-slate-800 px-2 py-2.5 grid grid-cols-4 gap-1.5 select-none">
          <button
            onClick={() => setActiveTab('tts')}
            className={`py-2 px-1.5 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'tts'
                ? 'bg-amber-500/15 text-amber-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Volume2 className="w-5 h-5" />
            <span className="text-[10px] truncate">{ui.tabTts}</span>
          </button>

          <button
            onClick={() => setActiveTab('clone')}
            className={`py-2 px-1.5 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'clone'
                ? 'bg-emerald-500/15 text-emerald-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Mic className="w-5 h-5" />
            <span className="text-[10px] truncate">{ui.tabClone}</span>
          </button>

          <button
            onClick={() => setActiveTab('editor')}
            className={`py-2 px-1.5 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'editor'
                ? 'bg-sky-500/15 text-sky-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-5 h-5" />
            <span className="text-[10px] truncate">{ui.tabEditor}</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`py-2 px-1.5 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'settings'
                ? 'bg-purple-500/15 text-purple-300 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span className="text-[10px] truncate">{ui.tabSettings}</span>
          </button>
        </nav>

        {showUpgradeModal && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-3 overflow-y-auto">
            <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-amber-500/40 shadow-2xl p-4 space-y-3.5 relative my-auto">
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center space-y-1">
                <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold">
                  <Crown className="w-3.5 h-3.5" /> DESIVOICE BHARAT PRO
                </span>
                <h3 className="text-base font-extrabold text-white">
                  {isEnUi
                    ? '32 Languages • 160 AI Voices • 4x Cheaper than ElevenLabs'
                    : '32 भाषाएं • 160 AI आवाज़ें • ElevenLabs से 4 गुना सस्ता!'}
                </h3>
                {!user && (
                  <p className="text-[10px] text-amber-300/90">
                    {isEnUi
                      ? 'Note: Google Login is required before payment to save your plan securely.'
                      : 'नोट: पेमेंट से पहले Google Login जरूरी है ताकि आपका प्लान हमेशा सुरक्षित रहे।'}
                  </p>
                )}
              </div>

              <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isEnUi ? 'Monthly / Weekly' : 'मासिक (Monthly)'}
                </button>
                <button
                  onClick={() => {
                    setBillingCycle('yearly');
                    if (selectedPlanId === 'weekly') setSelectedPlanId('starter');
                  }}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1 ${
                    billingCycle === 'yearly'
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{isEnUi ? 'Yearly' : 'सालाना'}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-950/30 font-black">
                    2 MO FREE
                  </span>
                </button>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5">
                {PRICING_PLANS.filter((p) =>
                  billingCycle === 'yearly' ? !p.weeklyOnly : true
                ).map((plan) => {
                  const active = selectedPlanId === plan.id;
                  const price =
                    billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
                  const mins =
                    billingCycle === 'yearly' ? plan.minsYearly : plan.minsMonthly;
                  const periodLabel =
                    billingCycle === 'yearly'
                      ? isEnUi
                        ? '/ yr'
                        : '/ साल'
                      : isEnUi
                      ? plan.periodMonthlyEn
                      : plan.periodMonthlyHi;

                  return (
                    <button
                      key={plan.id}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-gradient-to-r from-amber-500/20 to-orange-600/15 border-2 border-amber-500 shadow-lg'
                          : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-extrabold text-white">
                            {isEnUi ? plan.nameEn : plan.nameHi}
                          </span>
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded-full font-extrabold ${
                              plan.popular
                                ? 'bg-amber-500 text-slate-950'
                                : 'bg-slate-700 text-amber-300'
                            }`}
                          >
                            {mins} MIN
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-300 mt-0.5 leading-snug">
                          {isEnUi ? plan.descEn : plan.descHi}
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-base font-black text-amber-300">
                          ₹{price.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10px] text-slate-400 font-semibold">
                          {periodLabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleRazorpayCheckout}
                disabled={isProcessingPayment}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {isProcessingPayment ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Opening Razorpay...
                  </>
                ) : !user ? (
                  isEnUi ? 'Login with Google & Pay Securely' : 'पहले Google लॉगिन करें व पेमेंट करें'
                ) : isEnUi ? (
                  'Pay Securely with Razorpay (UPI / Card)'
                ) : (
                  'Razorpay (UPI / GPay / PhonePe) से पेमेंट करें'
                )}
              </button>

              <div className="pt-2 border-t border-slate-800 space-y-1.5">
                <p className="text-[10px] text-slate-400 text-center">
                  {isEnUi ? 'Owner / Tester VIP PIN:' : 'ओनर / टेस्टर VIP PIN है? नीचे डालें:'}
                </p>
                <div className="flex gap-2">
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="PIN"
                    className="flex-1 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:border-amber-500 focus:outline-none text-center tracking-widest"
                  />
                  <button
                    onClick={handleUnlockPin}
                    className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs"
                  >
                    Unlock
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeLegalPage && (
          <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-sm z-50 flex items-center justify-center p-3">
            <div className="w-full max-w-md max-h-[85vh] rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl flex flex-col overflow-hidden">
              <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-amber-300 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  {activeLegalPage === 'privacy' && 'Privacy Policy — DesiVoice AI'}
                  {activeLegalPage === 'terms' && 'Terms & Conditions — DesiVoice AI'}
                  {activeLegalPage === 'refund' && 'Refund & Cancellation Policy'}
                  {activeLegalPage === 'contact' && 'Contact Us & Support'}
                </h3>
                <button
                  onClick={() => setActiveLegalPage(null)}
                  className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 overflow-y-auto text-xs text-slate-300 space-y-3 leading-relaxed">
                {activeLegalPage === 'privacy' && (
                  <>
                    <p className="text-[11px] text-slate-400">Last Updated: December 2026 • {OFFICIAL_DOMAIN}</p>
                    <p>
                      <strong className="text-white">DesiVoice AI</strong> respects your privacy. We use Google Sign-In via Firebase to securely save your active plan minutes and custom voice profiles.
                    </p>
                    <p>
                      Your raw voice recordings in the Voice Clone & Editor tools are analyzed locally inside your browser and are never sold or shared with third-party advertisers.
                    </p>
                    <p>
                      For any privacy-related queries, email us at{' '}
                      <a href={`mailto:${SUPPORT_EMAIL}`} className="text-amber-300 underline font-semibold">
                        {SUPPORT_EMAIL}
                      </a>
                      .
                    </p>
                  </>
                )}

                {activeLegalPage === 'terms' && (
                  <>
                    <p className="text-[11px] text-slate-400">Last Updated: December 2026 • {OFFICIAL_DOMAIN}</p>
                    <p>
                      By using <strong className="text-white">DesiVoice AI</strong>, you agree to use generated AI voices responsibly and comply with Indian laws. You must not use this service to create deceptive, defamatory, or illegal impersonations.
                    </p>
                    <p>
                      Paid plans grant the specified audio minutes and commercial usage rights for YouTube, Reels, podcasts, and educational content.
                    </p>
                  </>
                )}

                {activeLegalPage === 'refund' && (
                  <>
                    <p className="text-[11px] text-slate-400">Last Updated: December 2026 • {OFFICIAL_DOMAIN}</p>
                    <p>
                      Since AI voice generation consumes real-time cloud compute credits immediately, digital subscription plans are generally non-refundable once minutes are used.
                    </p>
                    <p>
                      If money is deducted for a failed transaction or duplicate charge, please email your Payment ID to{' '}
                      <a href={`mailto:${SUPPORT_EMAIL}`} className="text-amber-300 underline font-semibold">
                        {SUPPORT_EMAIL}
                      </a>
                      . Eligible refunds are processed back to the original payment method within 5–7 working days.
                    </p>
                  </>
                )}

                {activeLegalPage === 'contact' && (
                  <>
                    <p className="text-[11px] text-slate-400">We are here to help you!</p>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                      <p className="font-bold text-white flex items-center gap-2">
                        <Mail className="w-4 h-4 text-amber-400" /> Official Support Email
                      </p>
                      <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="text-amber-300 underline font-semibold block"
                      >
                        {SUPPORT_EMAIL}
                      </a>
                      <p className="text-[11px] text-slate-400 pt-1">
                        Website: {OFFICIAL_DOMAIN}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Support Hours: Mon–Sat, 10:00 AM – 7:00 PM IST
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="p-3 bg-slate-950 border-t border-slate-800">
                <button
                  onClick={() => setActiveLegalPage(null)}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```
