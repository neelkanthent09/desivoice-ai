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
  X
} from 'lucide-react';

// --- LAUNCH MONETIZATION & ADMIN CONFIG ---
const ADMIN_SECRET_PIN = '1407';
const FREE_DAILY_WORD_LIMIT = 500;
const FREE_ALLOWED_ACCENTS = ['hindi', 'haryanvi', 'indian_english'];

// --- MULTILINGUAL APP INTERFACE DICTIONARY (10 LANGUAGES) ---
const UI_LANGUAGES = [
  { id: 'hi', name: 'हिंदी', sub: 'Hindi' },
  { id: 'en', name: 'English', sub: 'अंग्रेज़ी' },
  { id: 'hr', name: 'हरियाणवी', sub: 'Desi Haryanvi' },
  { id: 'pa', name: 'ਪੰਜਾਬੀ', sub: 'Punjabi' },
  { id: 'mr', name: 'मराठी', sub: 'Marathi' },
  { id: 'gu', name: 'ગુજરાતી', sub: 'Gujarati' },
  { id: 'bn', name: 'বাংলা', sub: 'Bengali' },
  { id: 'ta', name: 'தமிழ்', sub: 'Tamil' },
  { id: 'te', name: 'తెలుగు', sub: 'Telugu' },
  { id: 'ml', name: 'മലയാളം', sub: 'Malayalam' }
];

const UI_TEXT = {
  hi: {
    subtitle: 'कश्मीर से कन्याकुमारी • 18 भाषाएं • MP3/WAV',
    step1: '1. बोलने की भाषा / नैरेटर चुनें',
    step2: '2. टेक्स्ट या पूरी कहानी पेस्ट करें',
    placeholder: 'यहाँ किसी भी भारतीय भाषा में टेक्स्ट या लंबी YouTube कहानी पेस्ट करें...',
    chars: 'अक्षर',
    partsFast: 'बड़े भाग (Fast)',
    clear: 'साफ़ करें',
    sample: 'सैंपल',
    voiceType: 'आवाज़ का प्रकार (AI Voice)',
    male: 'पुरुष (Male)',
    female: 'महिला (Female)',
    dialectTitle: 'ऑटो देसी तड़का (Dialect Touch)',
    dialectSub: 'हिंदी कहानी के लिए OFF रखें, ठेठ देसी रील्स के लिए ON करें',
    pitch: 'भारीपन (Pitch)',
    speed: 'रफ़्तार (Speed)',
    speakNow: 'आवाज़ में सुनें (Speak Now)',
    makeFullStory: 'पूरी कहानी बनाएं',
    stopSpeak: 'बोलना रोकें (Stop)',
    playAgain: 'फिर सुनें',
    saveWav: 'WAV सेव',
    saveMp3: 'MP3 सेव',
    editVoice: 'एडिट करें',
    tabTts: 'बोलो (TTS)',
    tabClone: 'वॉइस क्लोन',
    tabEditor: 'एडिटर',
    tabSettings: 'सेटिंग्स',
    settingsTitle: 'ऐप सेटिंग्स और भाषा (Settings)',
    uiLangLabel: '1. ऐप के बटन और मेनू की भाषा चुनें (App Language)',
    apiKeyLabel: '2. मल्टीपल Gemini API Keys (कॉमा लगाकर 1 से 15+ Keys डालें)',
    chunkModeLabel: '3. लंबी कहानी (Long Story) इंजन स्पीड',
    cacheResetBtn: 'ऐप अपडेट / पुरानी Cache रीसेट करें'
  },
  en: {
    subtitle: 'Kashmir to Kanyakumari • 18 Languages • MP3/WAV',
    step1: '1. Choose Speaking Language / Narrator',
    step2: '2. Paste Script or Full YouTube Story',
    placeholder: 'Type or paste text or a long YouTube story in any Indian language...',
    chars: 'chars',
    partsFast: 'parts (Fast)',
    clear: 'Clear',
    sample: 'Sample',
    voiceType: 'AI Voice Gender',
    male: 'Male',
    female: 'Female',
    dialectTitle: 'Auto Regional Dialect Touch',
    dialectSub: 'Keep OFF for clean stories, turn ON for local desi slang',
    pitch: 'Voice Pitch',
    speed: 'Voice Speed',
    speakNow: 'Generate & Speak Now',
    makeFullStory: 'Generate Full Story',
    stopSpeak: 'Stop Playing',
    playAgain: 'Replay',
    saveWav: 'Save WAV',
    saveMp3: 'Save MP3',
    editVoice: 'Edit Audio',
    tabTts: 'Speak (18)',
    tabClone: 'Voice Clone',
    tabEditor: 'Editor',
    tabSettings: 'Settings',
    settingsTitle: 'App Settings & Interface Language',
    uiLangLabel: '1. Choose App Interface Language',
    apiKeyLabel: '2. Multiple Gemini API Keys (Comma-separated for Auto-Rotation)',
    chunkModeLabel: '3. Long Story Chunk Speed Mode',
    cacheResetBtn: 'Force Refresh App & Clear Old Cache'
  },
  hr: {
    subtitle: 'कश्मीर तै कन्याकुमारी • 18 बोली • MP3 + WAV',
    step1: '1. बोलण की बोली / आवाज़ चुन ले',
    step2: '2. उरै पूरी कहानी या स्क्रिप्ट चेप दे',
    placeholder: 'उरै किसी भी बोली में अपनी पूरी YouTube कहानी या रील की स्क्रिप्ट लिख...',
    chars: 'अक्षर',
    partsFast: 'हिस्से (फास्ट)',
    clear: 'मिटा दे',
    sample: 'सैंपल भर',
    voiceType: 'किसकी आवाज़ चाइये?',
    male: 'छोरा (Male)',
    female: 'छोरी (Female)',
    dialectTitle: 'देसी हरियाणवी तड़का',
    dialectSub: 'हिंदी कहानी खातर OFF राखिये, देसी रील खातर ON कर ले',
    pitch: 'भारीपन (Pitch)',
    speed: 'रफ़्तार (Speed)',
    speakNow: 'बुलवा के सुण (Speak)',
    makeFullStory: 'पूरी कहानी बणा',
    stopSpeak: 'चुप कर (Stop)',
    playAgain: 'फेर सुण',
    saveWav: 'WAV सेव',
    saveMp3: 'MP3 सेव',
    editVoice: 'आवाज़ सेट कर',
    tabTts: 'बुलवाओ',
    tabClone: 'आवाज़ नकल',
    tabEditor: 'मिक्सर',
    tabSettings: 'सेटिंग्स',
    settingsTitle: 'ऐप की सेटिंग और भाषा',
    uiLangLabel: '1. ऐप के बटनां की भाषा बदल ले',
    apiKeyLabel: '2. अपनी Gemini API Keys (कॉमा लगाके कई सारी डाल दे)',
    chunkModeLabel: '3. लंबी कहानी बणाण की स्पीड',
    cacheResetBtn: 'पुरानी Cache साफ़ करके नया अपडेट लाओ'
  },
  pa: {
    subtitle: 'ਕਸ਼ਮੀਰ ਤੋਂ ਕੰਨਿਆਕੁਮਾਰੀ • 18 ਭਾਸ਼ਾਵਾਂ • MP3/WAV',
    step1: '1. ਬੋਲਣ ਵਾਲੀ ਭਾਸ਼ਾ / ਆਵਾਜ਼ ਚੁਣੋ',
    step2: '2. ਆਪਣੀ ਸਕ੍ਰਿਪਟ ਜਾਂ ਪੂਰੀ ਕਹਾਣੀ ਪੇਸਟ ਕਰੋ',
    placeholder: 'ਇੱਥੇ ਕਿਸੇ ਵੀ ਭਾਰਤੀ ਭਾਸ਼ਾ ਵਿੱਚ ਟੈਕਸਟ ਜਾਂ ਲੰਬੀ ਕਹਾਣੀ ਲਿਖੋ...',
    chars: 'ਅੱਖਰ',
    partsFast: 'ਭਾਗ (Fast)',
    clear: 'ਸਾਫ਼ ਕਰੋ',
    sample: 'ਸੈਂਪਲ',
    voiceType: 'ਆਵਾਜ਼ ਦੀ ਕਿਸਮ (AI Voice)',
    male: 'ਪੁਰਸ਼ (Male)',
    female: 'ਮਹਿਲਾ (Female)',
    dialectTitle: 'ਦੇਸੀ ਲਹਿਜ਼ਾ ਤੜਕਾ',
    dialectSub: 'ਕਹਾਣੀ ਲਈ OFF ਰੱਖੋ, ਦੇਸੀ ਰੀਲਾਂ ਲਈ ON ਕਰੋ',
    pitch: 'ਭਾਰੀਪਣ (Pitch)',
    speed: 'ਰਫ਼्तਾਰ (Speed)',
    speakNow: 'ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ',
    makeFullStory: 'ਪੂਰੀ ਕਹਾਣੀ ਬਣਾਓ',
    stopSpeak: 'ਰੋਕੋ (Stop)',
    playAgain: 'ਦੁਬਾਰਾ ਸੁਣੋ',
    saveWav: 'WAV ਸੇਵ',
    saveMp3: 'MP3 ਸੇਵ',
    editVoice: 'ਐਡਿਟ ਕਰੋ',
    tabTts: 'ਬੋਲੋ (TTS)',
    tabClone: 'ਵੌਇਸ ਕਲੋਨ',
    tabEditor: 'ਐਡੀਟਰ',
    tabSettings: 'ਸੈਟਿੰਗਾਂ',
    settingsTitle: 'ਐਪ ਸੈਟਿੰਗਾਂ ਅਤੇ ਭਾਸ਼ਾ',
    uiLangLabel: '1. ਐਪ ਇੰਟਰਫੇਸ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ',
    apiKeyLabel: '2. ਆਪਣੀਆਂ Gemini API Keys (Comma-separated)',
    chunkModeLabel: '3. ਲੰਬੀ ਕਹਾਣੀ ਸਪੀਡ ਮੋਡ',
    cacheResetBtn: 'ਐਪ ਕੈਸ਼ ਰੀਸੈਟ ਅਤੇ ਅਪਡੇਟ ਕਰੋ'
  },
  mr: {
    subtitle: 'काश्मीर ते कन्याकुमारी • १८ भाषा • MP3/WAV',
    step1: '1. बोलण्याची भाषा / आवाज निवडा',
    step2: '2. मजकूर किंवा संपूर्ण कथा पेस्ट करा',
    placeholder: 'येथे कोणत्याही भारतीय भाषेत मजकूर किंवा मोठी कथा पेस्ट करा...',
    chars: 'अक्षरे',
    partsFast: 'भाग (Fast)',
    clear: 'पुसा',
    sample: 'नमुना',
    voiceType: 'आवाजाचा प्रकार',
    male: 'पुरुष (Male)',
    female: 'स्त्री (Female)',
    dialectTitle: 'स्थानिक बोली तडका',
    dialectSub: 'कथेसाठी OFF ठेवा, रील्ससाठी ON करा',
    pitch: 'आवाज जाडी (Pitch)',
    speed: 'वेग (Speed)',
    speakNow: 'आवाजात ऐका',
    makeFullStory: 'संपूर्ण कथा बनवा',
    stopSpeak: 'थांबवा',
    playAgain: 'पुन्हा ऐका',
    saveWav: 'WAV सेव्ह',
    saveMp3: 'MP3 सेव्ह',
    editVoice: 'एडिट करा',
    tabTts: 'बोला (TTS)',
    tabClone: 'व्हॉइस क्लोन',
    tabEditor: 'एडिटर',
    tabSettings: 'सेटिंग्ज',
    settingsTitle: 'ॲप सेटिंग्ज आणि भाषा',
    uiLangLabel: '1. ॲपची भाषा निवडा (App Language)',
    apiKeyLabel: '2. तुमच्या Gemini API Keys (Comma-separated)',
    chunkModeLabel: '3. मोठी कथा स्पीड मोड',
    cacheResetBtn: 'जुनी कॅश साफ करा आणि अपडेट करा'
  },
  gu: {
    subtitle: 'કાશ્મીરથી કન્યાકુમારી • ૧૮ ભાષાઓ • MP3/WAV',
    step1: '1. બોલવાની ભાષા / અવાજ પસંદ કરો',
    step2: '2. ટેક્સ્ટ અથવા આખી વાર્તા પેસ્ટ કરો',
    placeholder: 'અહીં કોઈપણ ભારતીય ભાષામાં ટેક્સ્ટ અથવા લાંબી વાર્તા લખો...',
    chars: 'અક્ષરો',
    partsFast: 'ભાગ (Fast)',
    clear: 'સાફ કરો',
    sample: 'સેમ્પલ',
    voiceType: 'અવાજનો પ્રકાર',
    male: 'પુરુષ (Male)',
    female: 'મહિલા (Female)',
    dialectTitle: 'દેશી લહેજો (Dialect Touch)',
    dialectSub: 'વાર્તા માટે OFF રાખો, રીલ્સ માટે ON કરો',
    pitch: 'ભારેપણું (Pitch)',
    speed: 'ઝડપ (Speed)',
    speakNow: 'અવાજમાં સાંભળો',
    makeFullStory: 'આખી વાર્તા બનાવો',
    stopSpeak: 'રોકો (Stop)',
    playAgain: 'ફરી સાંભળો',
    saveWav: 'WAV સેવ',
    saveMp3: 'MP3 સેવ',
    editVoice: 'એડિટ કરો',
    tabTts: 'બોલો (TTS)',
    tabClone: 'વોઇસ ક્લોન',
    tabEditor: 'એડિટર',
    tabSettings: 'સેટિંગ્સ',
    settingsTitle: 'એપ સેટિંગ્સ અને ભાષા',
    uiLangLabel: '1. એપની ભાષા પસંદ કરો',
    apiKeyLabel: '2. તમારી Gemini API Keys (Comma-separated)',
    chunkModeLabel: '3. લાંબી વાર્તા સ્પીડ મોડ',
    cacheResetBtn: 'કેશ સાફ કરો અને એપ અપડેટ કરો'
  },
  bn: {
    subtitle: 'কাশ্মীর থেকে কন্যাকুমারী • ১৮টি ভাষা • MP3/WAV',
    step1: '1. ভয়েস এবং ভাষা নির্বাচন করুন',
    step2: '2. টেক্সট বা সম্পূর্ণ গল্প পেস্ট করুন',
    placeholder: 'যেকোনো ভারতীয় ভাষায় আপনার গল্প বা স্ক্রিপ্ট এখানে লিখুন...',
    chars: 'অক্ষর',
    partsFast: 'অংশ (Fast)',
    clear: 'মুছুন',
    sample: 'স্যাম্পল',
    voiceType: 'কণ্ঠস্বরের ধরন',
    male: 'পুরুষ (Male)',
    female: 'মহিলা (Female)',
    dialectTitle: 'আঞ্চলিক ডায়ালেক্ট টাচ',
    dialectSub: 'গল্পের জন্য OFF রাখুন, রিলের জন্য ON করুন',
    pitch: 'পিচ (Pitch)',
    speed: 'গতি (Speed)',
    speakNow: 'ভয়েস শুনুন',
    makeFullStory: 'সম্পূর্ণ গল্প তৈরি করুন',
    stopSpeak: 'থামুন',
    playAgain: 'আবার শুনুন',
    saveWav: 'WAV সেভ',
    saveMp3: 'MP3 সেভ',
    editVoice: 'এডিট',
    tabTts: 'ভয়েস (TTS)',
    tabClone: 'ভয়েস ক্লোন',
    tabEditor: 'এডিটর',
    tabSettings: 'সেটিংস',
    settingsTitle: 'অ্যাপ সেটিংস এবং ভাষা',
    uiLangLabel: '1. অ্যাপের ভাষা নির্বাচন করুন',
    apiKeyLabel: '2. একাধিক Gemini API Keys (কমা দিয়ে লিখুন)',
    chunkModeLabel: '3. লং স্টোরি স্পিড মোড',
    cacheResetBtn: 'ক্যাশে পরিষ্কার ও অ্যাপ আপডেট করুন'
  },
  ta: {
    subtitle: 'காஷ்மீர் முதல் கன்னியாகுமரி வரை • 18 மொழிகள் • MP3/WAV',
    step1: '1. பேசும் மொழி / குரலைத் தேர்ந்தெடுக்கவும்',
    step2: '2. உரை அல்லது முழு கதையை ஒட்டவும்',
    placeholder: 'எந்த இந்திய மொழியிலும் உங்கள் கதை அல்லது உரையை இங்கே உள்ளிடவும்...',
    chars: 'எழுத்துக்கள்',
    partsFast: 'பகுதிகள்',
    clear: 'அழி',
    sample: 'மாதிரி',
    voiceType: 'குரல் வகை (AI Voice)',
    male: 'ஆண் (Male)',
    female: 'பெண் (Female)',
    dialectTitle: 'வட்டார வழக்கு (Dialect)',
    dialectSub: 'கதைகளுக்கு OFF வைக்கவும்',
    pitch: 'சுருதி (Pitch)',
    speed: 'வேகம் (Speed)',
    speakNow: 'குரலில் கேளுங்கள்',
    makeFullStory: 'முழு கதையை உருவாக்கு',
    stopSpeak: 'நிறுத்து',
    playAgain: 'மீண்டும் கேள்',
    saveWav: 'WAV சேமி',
    saveMp3: 'MP3 சேமி',
    editVoice: 'எடிட்',
    tabTts: 'பேசு (TTS)',
    tabClone: 'குரல் குளோன்',
    tabEditor: 'எடிட்டர்',
    tabSettings: 'அமைப்புகள்',
    settingsTitle: 'செயலி அமைப்புகள் & மொழி',
    uiLangLabel: '1. செயலியின் மொழியைத் தேர்ந்தெடுக்கவும்',
    apiKeyLabel: '2. உங்கள் Gemini API Keys (Comma-separated)',
    chunkModeLabel: '3. நீண்ட கதை வேக முறை',
    cacheResetBtn: 'பழைய கேட்சை நீக்கி புதுப்பிக்கவும்'
  },
  te: {
    subtitle: 'కాశ్మీర్ నుండి కన్యాకుమారి వరకు • 18 భాషలు • MP3/WAV',
    step1: '1. మాట్లాడే భాష / వాయిస్ ఎంచుకోండి',
    step2: '2. టెక్స్ట్ లేదా పూర్తి కథను పేస్ట్ చేయండి',
    placeholder: 'ఏదైనా భారతీయ భాషలో మీ కథ లేదా స్క్రిప్ట్‌ను ఇక్కడ పేస్ట్ చేయండి...',
    chars: 'అక్షరాలు',
    partsFast: 'భాగాలు',
    clear: 'క్లియర్',
    sample: 'శాంపిల్',
    voiceType: 'వాయిస్ రకం (AI Voice)',
    male: 'పురుషుడు (Male)',
    female: 'మహిళ (Female)',
    dialectTitle: 'యాస టచ్ (Dialect)',
    dialectSub: 'కథల కోసం OFF ఉంచండి',
    pitch: 'పిచ్ (Pitch)',
    speed: 'వేగం (Speed)',
    speakNow: 'వాయిస్ వినండి',
    makeFullStory: 'పూర్తి కథను రూపొందించండి',
    stopSpeak: 'ఆపండి',
    playAgain: 'మళ్ళీ వినండి',
    saveWav: 'WAV సేవ్',
    saveMp3: 'MP3 సేవ్',
    editVoice: 'ఎడిట్',
    tabTts: 'మాట్లాడు',
    tabClone: 'వాయిస్ క్లోన్',
    tabEditor: 'ఎడిటర్',
    tabSettings: 'సెట్టింగ్స్',
    settingsTitle: 'యాప్ సెట్టింగ్స్ & భాష',
    uiLangLabel: '1. యాప్ ఇంటర్‌ఫేస్ భాషను ఎంచుకోండి',
    apiKeyLabel: '2. మీ Gemini API Keys (Comma-separated)',
    chunkModeLabel: '3. లాంగ్ స్టోరీ స్పీడ్ మోడ్',
    cacheResetBtn: 'క్యాష్ క్లియర్ చేసి యాప్ అప్‌డేట్ చేయండి'
  },
  ml: {
    subtitle: 'കാശ്മീർ മുതൽ കന്യാകുമാരി വരെ • 18 ഭാഷകൾ • MP3/WAV',
    step1: '1. സംസാരിക്കുന്ന ഭാഷ / ശബ്ദം തിരഞ്ഞെടുക്കുക',
    step2: '2. ടെക്സ്റ്റ് അല്ലെങ്കിൽ മുഴുവൻ കഥയും പേസ്റ്റ് ചെയ്യുക',
    placeholder: 'ഏത് ഇന്ത്യൻ ഭാഷയിലും നിങ്ങളുടെ കഥ അല്ലെങ്കിൽ സ്ക്രിപ്റ്റ് ഇവിടെ ടൈപ്പ് ചെയ്യുക...',
    chars: 'അക്ഷരങ്ങൾ',
    partsFast: 'ഭാഗങ്ങൾ',
    clear: 'മായ്ക്കുക',
    sample: 'സാമ്പിൾ',
    voiceType: 'ശബ്ദ തരം (AI Voice)',
    male: 'പുരുഷൻ (Male)',
    female: 'സ്ത്രീ (Female)',
    dialectTitle: 'പ്രാദേശിക ശൈലി',
    dialectSub: 'കഥകൾക്ക് OFF ആയി വയ്ക്കുക',
    pitch: 'പിച്ച് (Pitch)',
    speed: 'വേഗത (Speed)',
    speakNow: 'ശബ്ദത്തിൽ കേൾക്കുക',
    makeFullStory: 'മുഴുവൻ കഥയും നിർമ്മിക്കുക',
    stopSpeak: 'നിർത്തുക',
    playAgain: 'വീണ്ടും കേൾക്കുക',
    saveWav: 'WAV സേവ്',
    saveMp3: 'MP3 സേവ്',
    editVoice: 'എഡിറ്റ്',
    tabTts: 'സംസാരിക്കൂ',
    tabClone: 'വോയ്സ് ക്ലോൺ',
    tabEditor: 'എഡിറ്റർ',
    tabSettings: 'സെറ്റിംഗ്സ്',
    settingsTitle: 'ആപ്പ് സെറ്റിംഗ്സ് & ഭാഷ',
    uiLangLabel: '1. ആപ്പിന്റെ ഭാഷ തിരഞ്ഞെടുക്കുക',
    apiKeyLabel: '2. നിങ്ങളുടെ Gemini API Keys (Comma-separated)',
    chunkModeLabel: '3. ലോംഗ് സ്റ്റോറി സ്പീഡ് മോഡ്',
    cacheResetBtn: 'ക്യാഷ് ക്ലിയർ ചെയ്ത് അപ്ഡേറ്റ് ചെയ്യുക'
  }
};

function splitStoryIntoChunks(rawText, maxChunkLength = 1200) {
  const cleaned = rawText
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\r\n/g, '\n')
    .trim();

  if (!cleaned) return [];
  if (cleaned.length <= maxChunkLength) return [cleaned];

  const rawSentences = cleaned
    .replace(/([।!?.])\s+/g, '$1\n')
    .split(/\n+/);

  const chunks = [];
  let current = '';

  for (const s of rawSentences) {
    const sentence = s.trim();
    if (!sentence) continue;

    if (sentence.length > maxChunkLength) {
      if (current) {
        chunks.push(current.trim());
        current = '';
      }
      const words = sentence.split(/\s+/);
      let tempPart = '';
      for (const word of words) {
        if ((tempPart + ' ' + word).trim().length > maxChunkLength) {
          if (tempPart) chunks.push(tempPart.trim());
          tempPart = word;
        } else {
          tempPart = (tempPart + ' ' + word).trim();
        }
      }
      if (tempPart) current = tempPart;
    } else if ((current + ' ' + sentence).trim().length > maxChunkLength) {
      if (current) chunks.push(current.trim());
      current = sentence;
    } else {
      current = (current + ' ' + sentence).trim();
    }
  }

  if (current.trim()) {
    chunks.push(current.trim());
  }

  return chunks;
}

function mergeAudioBuffers(buffers, audioCtx, pauseSec = 0.28) {
  if (!buffers || buffers.length === 0) return null;
  if (buffers.length === 1) return buffers[0];

  const sampleRate = buffers[0].sampleRate;
  const pauseSamples = Math.floor(sampleRate * pauseSec);
  const totalLength =
    buffers.reduce((acc, b) => acc + b.length, 0) +
    pauseSamples * (buffers.length - 1);

  const merged = audioCtx.createBuffer(1, totalLength, sampleRate);
  const outputData = merged.getChannelData(0);

  let offset = 0;
  buffers.forEach((buf, idx) => {
    outputData.set(buf.getChannelData(0), offset);
    offset += buf.length;
    if (idx < buffers.length - 1) {
      offset += pauseSamples;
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

// --- SMART MULTI-KEY AUTO-ROTATION FETCHER ---
async function fetchGeminiNeuralTTS(
  promptText,
  voiceName = 'Charon',
  onCooldown,
  directUserKeysRaw = '',
  chunkIndex = 0
) {
  const retryDelays = [21000, 25000];

  const directKeys = (directUserKeysRaw || '')
    .split(/[\n,]+/)
    .map((k) => k.replace(/['"\s]/g, '').trim())
    .filter((k) => k.startsWith('AIza'));

  if (directKeys.length > 0) {
    for (let round = 0; round <= retryDelays.length; round++) {
      const startIdx = chunkIndex % directKeys.length;
      let sawRateLimit = false;

      for (let offset = 0; offset < directKeys.length; offset++) {
        const cleanKey = directKeys[(startIdx + offset) % directKeys.length];
        const directUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${cleanKey}`;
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
          if (!audioData) throw new Error('No audio returned');
          const rateMatch = mimeType.match(/rate=(\d+)/);
          return { audioData, sampleRate: rateMatch ? parseInt(rateMatch[1], 10) : 24000 };
        }

        if (res.status === 429 || res.status >= 500) {
          sawRateLimit = true;
          continue;
        }
      }

      if (sawRateLimit && round < retryDelays.length) {
        const waitSec = Math.round(retryDelays[round] / 1000);
        for (let s = waitSec; s > 0; s--) {
          if (onCooldown) onCooldown(s);
          await new Promise((r) => setTimeout(r, 1000));
        }
        continue;
      }

      throw new Error('Settings में डाली गईं सभी API Keys का आज का कोटा पूरा हो गया है!');
    }
  }

  let lastProdErr = null;
  for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
    try {
      const prodRes = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ promptText, voiceName, chunkIndex })
      });

      const prodData = await prodRes.json().catch(() => ({}));

      if (prodRes.ok && prodData?.audioData) {
        return {
          audioData: prodData.audioData,
          sampleRate: prodData.sampleRate || 24000
        };
      }

      const errMsg = prodData?.error || `HTTP ${prodRes.status}`;
      const isDailyQuota =
        errMsg.includes('PerDay') ||
        errMsg.includes('daily') ||
        errMsg.includes('DAILY');

      if (isDailyQuota) {
        throw new Error(
          'सभी सर्वर API Keys का आज का Free कोटा पूरा हो गया है! Settings टैब में नई API Key डालें या कल Resume दबाएं।'
        );
      }

      if ((prodRes.status === 429 || prodRes.status >= 500) && attempt < retryDelays.length) {
        const waitSec = Math.round(retryDelays[attempt] / 1000);
        for (let s = waitSec; s > 0; s--) {
          if (onCooldown) onCooldown(s);
          await new Promise((r) => setTimeout(r, 1000));
        }
        continue;
      }

      lastProdErr = new Error(errMsg);
      break;
    } catch (err) {
      if (err.message && err.message.includes('कोटा')) {
        throw err;
      }
      lastProdErr = err;
      break;
    }
  }

  throw lastProdErr || new Error('TTS request failed');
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

// --- HELPER: On-Demand MP3 Encoder Loader ---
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
        reject(new Error('MP3 इंजन लोड नहीं हो पाया'));
      }
    };
    script.onerror = () => {
      lameLoaderPromise = null;
      reject(new Error('MP3 इंजन के लिए इंटरनेट कनेक्शन चेक करें'));
    };
    document.head.appendChild(script);
  });

  return lameLoaderPromise;
}

async function audioBufferToMp3(buffer, kbps = 128) {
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

// --- HELPER: Real DSP Voice Sample Analyzer (Autocorrelation F0 Hz + Warmth/Clarity) ---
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
  let toneLabel = 'गहरी स्टोरीटेलर आवाज़ (Deep Male)';
  let baseRefHz = 128;
  let customStyle =
    'Speak with a warm, natural, resonant vocal timbre matching a confident Indian narrator';

  if (medianF0 < 116) {
    matchedVoice = 'Algenib';
    baseRefHz = 106;
    toneLabel = `भारी बेस आवाज़ (${medianF0} Hz • Deep Bass)`;
    customStyle =
      'Speak in a deep, heavy, bass-rich, authoritative Indian male voice with strong chest resonance';
  } else if (medianF0 < 142) {
    matchedVoice = 'Charon';
    baseRefHz = 128;
    toneLabel = `दमदार नैरेटर टोन (${medianF0} Hz • Warm Male)`;
    customStyle =
      'Speak in a rich, warm, cinematic Indian male storytelling voice with smooth natural pauses';
  } else if (medianF0 < 172) {
    matchedVoice = 'Puck';
    baseRefHz = 155;
    toneLabel = `जोशीली क्रिस्प टोन (${medianF0} Hz • Crisp Mid)`;
    customStyle =
      'Speak in a clear, energetic, expressive mid-tone Indian voice with lively natural rhythm';
  } else if (medianF0 < 215) {
    matchedVoice = 'Aoede';
    baseRefHz = 192;
    toneLabel = `मधुर नेचुरल टोन (${medianF0} Hz • Warm Female)`;
    customStyle =
      'Speak in a warm, graceful, expressive Indian female storytelling voice with clear emotion';
  } else {
    matchedVoice = 'Laomedeia';
    baseRefHz = 230;
    toneLabel = `सुरीली हाई क्लैरिटी (${medianF0} Hz • Bright Female)`;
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

// --- HELPER: Bake Pitch & Cloned Vocal EQ into Downloaded MP3/WAV ---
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
  { id: 'all', label: '🇮🇳 All India (18)' },
  { id: 'north', label: '🏔️ North & Desi' },
  { id: 'west_east', label: '🏜️ West & East' },
  { id: 'south', label: '🌴 South India' }
];

const ACCENT_PRESETS = [
  {
    id: 'hindi',
    region: 'north',
    name: 'हिंदी स्टोरीटेलर (Hindi)',
    badge: 'YouTube Story',
    langCode: 'hi-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a deep, engaging, cinematic Indian Hindi storytelling narrator voice with natural pauses and rich emotion',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-indigo-500 to-blue-600',
    sample: 'नमस्कार दोस्तों! स्वागत है आपका किस्से कहानियाँ में। आज फिर इतिहास के एक भूले हुए पन्ने को पलटते हैं।',
    desc: 'किस्से-कहानियों व यूट्यूब के लिए दमदार हिंदी आवाज़'
  },
  {
    id: 'haryanvi',
    region: 'north',
    name: 'हरियाणवी (Haryanvi)',
    badge: 'Desi Swag',
    langCode: 'hi-IN',
    voiceName: 'Algenib',
    femaleVoice: 'Kore',
    styleInstruction:
      'Say in a bold, natural Desi Haryanvi regional Indian accent with confident local Haryanvi folk tone and expressive storytelling delivery',
    pitch: 0.96,
    rate: 0.98,
    color: 'from-amber-500 to-orange-600',
    sample: 'राम राम भाई सारया ने! के हाल चाल सै थारे? म्हारी बोली में दम सै!',
    desc: 'भारी और दमदार देसी हरियाणवी लहजा'
  },
  {
    id: 'punjabi',
    region: 'north',
    name: 'ਪੰਜਾਬੀ (Punjabi)',
    badge: 'Full Josh',
    langCode: 'pa-IN',
    voiceName: 'Puck',
    femaleVoice: 'Laomedeia',
    styleInstruction:
      'Say in an energetic, warm, authentic Punjabi accent with lively Punjabi rhythm and expressive delivery',
    pitch: 1.03,
    rate: 1.02,
    color: 'from-emerald-500 to-teal-600',
    sample: 'सत श्री अकाल जी! की हाल चाल ने बाई? चक्क दे फट्टे!',
    desc: 'जोशीला और मीठा पंजाबी अंदाज़'
  },
  {
    id: 'rajasthani',
    region: 'west_east',
    name: 'राजस्थानी (Marwadi)',
    badge: 'Royal Swag',
    langCode: 'hi-IN',
    voiceName: 'Orus',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a warm, royal, authentic Rajasthani Marwadi folk accent with hospitable traditional Rajasthani tone',
    pitch: 0.98,
    rate: 0.98,
    color: 'from-rose-500 to-orange-500',
    sample: 'खम्मा घणी सा! पधारो म्हारे देस, कांई हाल चाल है थारा?',
    desc: 'शाही मारवाड़ी और राजस्थानी मिठास'
  },
  {
    id: 'bhojpuri',
    region: 'north',
    name: 'भोजपुरी (Bhojpuri)',
    badge: 'Garda Style',
    langCode: 'hi-IN',
    voiceName: 'Fenrir',
    femaleVoice: 'Kore',
    styleInstruction:
      'Say in a lively, expressive, authentic Bhojpuri regional Indian accent with warm Purvanchal folk energy',
    pitch: 1.0,
    rate: 1.01,
    color: 'from-orange-500 to-red-600',
    sample: 'का हाल बा भईया? रउवा सबन के प्रणाम बा, आज त गर्दा उड़ा दीं!',
    desc: 'मज़ेदार और दिलकश भोजपुरी अंदाज़'
  },
  {
    id: 'urdu',
    region: 'north',
    name: 'उर्दू / दास्तानगोई (Urdu)',
    badge: 'Dastangoi',
    langCode: 'ur-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a poised, poetic Hindustani Urdu Dastangoi storytelling accent with clear talaffuz and soulful emotion',
    pitch: 0.97,
    rate: 0.97,
    color: 'from-purple-500 to-indigo-600',
    sample: 'ज़रा सोचिए, छह अगस्त अठारह सौ छप्पन की एक भीगी हुई शाम है। कलकत्ता के हॉल में झाड़-फ़ानूस जल रहे हैं।',
    desc: 'किस्सागोई और ऐतिहासिक कहानियों के लिए ख़ास'
  },
  {
    id: 'kashmiri',
    region: 'north',
    name: 'कश्मीरी (Kashmiri)',
    badge: 'Kashmir',
    langCode: 'ks-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a gentle, poetic, authentic Kashmiri accent with warm Himalayan valley intonation',
    pitch: 1.01,
    rate: 0.97,
    color: 'from-cyan-500 to-blue-600',
    sample: 'अस्सलामु अलैकुम! तोहि छुइ वारय? कश्मीरुक हुस्न छु बेमिसाल!',
    desc: 'कश्मीर की मीठी और सुकून भरी बोली'
  },
  {
    id: 'pahadi',
    region: 'north',
    name: 'डोगरी / पहाड़ी (Pahadi)',
    badge: 'Himalayan',
    langCode: 'hi-IN',
    voiceName: 'Puck',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a sweet, melodic Dogri and Himachali Pahadi regional Indian accent with pleasant mountain warmth',
    pitch: 1.02,
    rate: 0.99,
    color: 'from-teal-500 to-emerald-600',
    sample: 'जय देवा! केह् हाल चाल ऐ तुंदा? पहाड़ां दी हवा बड़ी प्यारी ऐ।',
    desc: 'जम्मू डोगरी, हिमाचली व गढ़वाली टोन'
  },
  {
    id: 'marathi',
    region: 'west_east',
    name: 'मराठी (Marathi)',
    badge: 'Maharashtra',
    langCode: 'mr-IN',
    voiceName: 'Orus',
    femaleVoice: 'Kore',
    styleInstruction:
      'Say in a clear, proud, authentic Marathi accent with natural Maharashtrian pronunciation and expressive cadence',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-amber-600 to-red-600',
    sample: 'नमस्कार मंडळी! कसे आहात सगळे? देसी व्हॉइस एआय मध्ये तुमचं स्वागत आहे!',
    desc: 'अस्सल मराठी बाणा और साफ़ उच्चारण'
  },
  {
    id: 'gujarati',
    region: 'west_east',
    name: 'ગુજરાતી (Gujarati)',
    badge: 'Garba Vibe',
    langCode: 'gu-IN',
    voiceName: 'Puck',
    femaleVoice: 'Laomedeia',
    styleInstruction:
      'Say in a cheerful, friendly, authentic Gujarati accent with warm Kathiawadi-Gujarati sweetness',
    pitch: 1.02,
    rate: 1.01,
    color: 'from-pink-500 to-rose-600',
    sample: 'કેમ છો મિત્રો! મજામાં ને? દેસી વોઇસ એઆઈ સ્ટુડિયોમાં આપનું સ્વાગત છે!',
    desc: 'मीठा और जोशीला गुजराती लहजा'
  },
  {
    id: 'bengali',
    region: 'west_east',
    name: 'বাংলা (Bengali)',
    badge: 'Mishti Bangla',
    langCode: 'bn-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a cultured, sweet, authentic Indian Bengali accent with natural Bangla literary warmth',
    pitch: 1.01,
    rate: 0.99,
    color: 'from-sky-500 to-indigo-600',
    sample: 'নমস্কার বন্ধুরা! কেমন আছেন সবাই? আমাদের ভয়েস স্টুডিওতে স্বাগতম!',
    desc: 'मधुर और कलात्मक बंगाली आवाज़'
  },
  {
    id: 'odia',
    region: 'west_east',
    name: 'ଓଡ଼ିଆ (Odia)',
    badge: 'Odisha',
    langCode: 'or-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a soft, melodious, authentic Odia accent with clear natural Odisha pronunciation',
    pitch: 1.0,
    rate: 0.99,
    color: 'from-violet-500 to-purple-600',
    sample: 'ନମସ୍କାର ବନ୍ଧୁଗଣ! ଆପଣମାନେ କେମିତି ଅଛନ୍ତି? ଦେଶୀ ଭଏସ୍ ଏଆଇ କୁ ସ୍ୱାଗତ!',
    desc: 'सुरीली और साफ़ ओडिया बोली'
  },
  {
    id: 'assamese',
    region: 'west_east',
    name: 'অসমীয়া (Assamese)',
    badge: 'Northeast',
    langCode: 'as-IN',
    voiceName: 'Puck',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a gentle, natural, authentic Assamese accent with warm Northeast Indian intonation',
    pitch: 1.01,
    rate: 0.99,
    color: 'from-lime-500 to-emerald-600',
    sample: 'নমস্কাৰ বন্ধুসকল! আপোনালোক ভালে আছেনে? দেচী ভইচ এআই লৈ স্বাগতম!',
    desc: 'पूर्वोत्तर भारत की प्यारी असमी आवाज़'
  },
  {
    id: 'tamil',
    region: 'south',
    name: 'தமிழ் (Tamil)',
    badge: 'Kanyakumari',
    langCode: 'ta-IN',
    voiceName: 'Algenib',
    femaleVoice: 'Kore',
    styleInstruction:
      'Say in a rich, expressive, authentic Indian Tamil accent with crisp Tamil Nadu pronunciation and natural rhythm',
    pitch: 0.98,
    rate: 1.0,
    color: 'from-red-500 to-amber-600',
    sample: 'வணக்கம் நண்பர்களே! எப்படி இருக்கீங்க? தேசி வாய்ஸ் ஏஐ ஸ்டுடியோவிற்கு வரவேற்கிறோம்!',
    desc: 'दमदार और स्पष्ट तमिल उच्चारण'
  },
  {
    id: 'telugu',
    region: 'south',
    name: 'తెలుగు (Telugu)',
    badge: 'Tollywood',
    langCode: 'te-IN',
    voiceName: 'Orus',
    femaleVoice: 'Laomedeia',
    styleInstruction:
      'Say in an energetic, clear, authentic Telugu accent with expressive Andhra and Telangana warmth',
    pitch: 1.0,
    rate: 1.01,
    color: 'from-amber-500 to-yellow-600',
    sample: 'నమస్కారం మిత్రులారా! అందరూ ఎలా ఉన్నారు? దేశీ వాయిస్ ఏఐ స్టూడియోకి స్వాగతం!',
    desc: 'जोशीली और मधुर तेलुगु आवाज़'
  },
  {
    id: 'kannada',
    region: 'south',
    name: 'ಕನ್ನಡ (Kannada)',
    badge: 'Karnataka',
    langCode: 'kn-IN',
    voiceName: 'Charon',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a warm, clear, authentic Kannada accent with natural Bengaluru and Mysuru grace',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-yellow-500 to-red-500',
    sample: 'ನಮಸ್ಕಾರ ಸ್ನೇಹಿತರೇ! ಎಲ್ಲರೂ ಹೇಗಿದ್ದೀರಾ? ದೇಸಿ ವಾಯ್ಸ್ ಎಐ ಸ್ಟುಡಿಯೋಗೆ ಸ್ವಾಗತ!',
    desc: 'साफ़ और सुरीली कन्नड़ आवाज़'
  },
  {
    id: 'malayalam',
    region: 'south',
    name: 'മലയാളം (Malayalam)',
    badge: 'Kerala Vibe',
    langCode: 'ml-IN',
    voiceName: 'Puck',
    femaleVoice: 'Aoede',
    styleInstruction:
      'Say in a smooth, natural, authentic Malayalam accent with pleasant Kerala coastal cadence',
    pitch: 1.01,
    rate: 1.0,
    color: 'from-emerald-600 to-green-500',
    sample: 'നമസ്കാരം സുഹൃത്തുക്കളെ! സുഖമാണോ? ദേശി വോയ്സ് എഐ സ്റ്റുഡിയോയിലേക്ക് സ്വാഗതം!',
    desc: 'केरल की नैचुरल मलयालम आवाज़'
  },
  {
    id: 'indian_english',
    region: 'north',
    name: 'Indian English',
    badge: 'Pan-India',
    langCode: 'en-IN',
    voiceName: 'Orus',
    femaleVoice: 'Kore',
    styleInstruction:
      'Say in a confident, warm, natural Indian English accent suitable for documentaries, podcasts, and storytelling',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-blue-500 to-cyan-600',
    sample: 'Hello friends! Welcome to DesiVoice AI Bharat Studio, connecting every voice from Kashmir to Kanyakumari!',
    desc: 'प्रोफेशनल इंडियन इंग्लिश वॉइसओवर'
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
  const [activeTab, setActiveTab] = useState('tts');
  const [toast, setToast] = useState(null);

  // --- PLAN, FREE WORD METER & SECRET ADMIN PIN (1407) STATE ---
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
  const [wordsUsedToday, setWordsUsedToday] = useState(() => {
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      const savedDate = localStorage.getItem('desivoice_usage_date');
      if (savedDate !== todayKey) {
        localStorage.setItem('desivoice_usage_date', todayKey);
        localStorage.setItem('desivoice_words_used', '0');
        return 0;
      }
      return parseInt(localStorage.getItem('desivoice_words_used') || '0', 10);
    } catch {
      return 0;
    }
  });
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [pinInput, setPinInput] = useState('');

  const hasFullAccess = isAdminUnlocked || isProUser;

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 5000);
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
      showToast('👑 Admin VIP Unlimited Mode चालू हो गया! सभी 18 भाषाएं व लंबी कहानी अनलॉक!', 'success');
    } else {
      showToast('गलत PIN! सही 4-अंकों का Admin PIN डालें।', 'error');
    }
  };

  const handleLockAdminMode = () => {
    setIsAdminUnlocked(false);
    setIsProUser(false);
    try {
      localStorage.removeItem('desivoice_admin_vip');
      localStorage.removeItem('desivoice_pro_active');
    } catch {}
    if (!FREE_ALLOWED_ACCENTS.includes(selectedAccent)) {
      setSelectedAccent('hindi');
    }
    showToast('Free User टेस्ट मोड चालू हो गया (500 शब्द लिमिट)!', 'info');
  };

  // --- MULTILINGUAL UI & SETTINGS STATE ---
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
  const [chunkSizeLimit, setChunkSizeLimit] = useState(1200);

  const ui = UI_TEXT[uiLang] || UI_TEXT.hi;

  const [regionFilter, setRegionFilter] = useState('all');
  const [ttsText, setTtsText] = useState(ACCENT_PRESETS[0].sample);
  const [selectedAccent, setSelectedAccent] = useState('hindi');
  const [selectedGenderVoice, setSelectedGenderVoice] = useState('male');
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

  // --- CLONED VOICES STATE (PERSISTED IN LOCALSTORAGE + REAL DSP VOICE PROFILE) ---
  const [clonedVoices, setClonedVoices] = useState(() => {
    const defaultDemo = [
      {
        id: 'clone-demo',
        name: 'मेरी क्लोन आवाज़ (Demo)',
        baseLang: 'hi-IN',
        accentStyle: 'hindi',
        voiceName: 'Charon',
        f0Hz: 126,
        toneLabel: 'दमदार नैरेटर टोन (126 Hz)',
        customStyle:
          'Speak in a rich, warm, cinematic Indian male storytelling voice with smooth natural pauses',
        pitch: 0.98,
        rate: 1.0,
        warmth: 6,
        clarity: 5,
        createdAt: 'Pre-installed'
      }
    ];
    try {
      const saved = localStorage.getItem('desivoice_cloned_voices_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return defaultDemo;
  });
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
  const [audioSourceLabel, setAudioSourceLabel] = useState('कोई ऑडियो लोड नहीं है');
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
      if (ttsSourceNodeRef.current) {
        try {
          ttsSourceNodeRef.current.stop();
        } catch {}
      }
      if (activeSourceNodeRef.current) {
        try {
          activeSourceNodeRef.current.stop();
        } catch {}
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

  const handleSelectVoiceCard = (voiceId, isCloned = false, autoLoadSample = false) => {
    if (!hasFullAccess && !isCloned && !FREE_ALLOWED_ACCENTS.includes(voiceId)) {
      setShowUpgradeModal(true);
      showToast('यह प्रीमियम भाषा PRO प्लान में अनलॉक होती है!', 'info');
      return;
    }
    if (!hasFullAccess && isCloned && voiceId !== 'clone-demo') {
      setShowUpgradeModal(true);
      return;
    }

    handleStopSpeak();
    setSelectedAccent(voiceId);

    if (isCloned) {
      const cv = clonedVoices.find((c) => c.id === voiceId);
      if (cv) {
        setTtsPitch(cv.pitch || 0.98);
        setTtsRate(cv.rate || 1.0);
        showToast(`"${cv.name}" क्लोन आवाज़ चुनी गई!`, 'success');
      }
    } else {
      const preset = ACCENT_PRESETS.find((p) => p.id === voiceId);
      if (preset) {
        setTtsPitch(preset.pitch);
        setTtsRate(preset.rate);
        if (autoLoadSample && ttsText.length < 160) {
          setTtsText(preset.sample);
          setResumeState(null);
        }
      }
    }
  };

  const playTtsAudioBuffer = async (buffer, customClonedProfile = null) => {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {}
    }

    if (ttsSourceNodeRef.current) {
      try {
        ttsSourceNodeRef.current.stop();
      } catch {}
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
      : selectedAccent === 'haryanvi'
      ? 4
      : 2;

    const clarityNode = ctx.createBiquadFilter();
    clarityNode.type = 'highshelf';
    clarityNode.frequency.value = 3200;
    clarityNode.gain.value = customClonedProfile ? customClonedProfile.clarity : 3;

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

  const publishMergedBuffers = (buffers, totalExpected, ctx) => {
    if (!buffers || buffers.length === 0) return null;
    const mergedBuffer = mergeAudioBuffers(buffers, ctx, 0.28);
    setLastTtsBuffer(mergedBuffer);

    const wavBlob = audioBufferToWav(mergedBuffer);
    setTtsAudioUrl((prevUrl) => {
      if (prevUrl) URL.revokeObjectURL(prevUrl);
      return URL.createObjectURL(wavBlob);
    });

    setAudioBuffer(mergedBuffer);
    setAudioSourceLabel(
      `AI कहानी (${buffers.length}/${totalExpected} भाग • ${Math.round(mergedBuffer.duration)}s)`
    );
    return mergedBuffer;
  };

  const handleSpeak = async (isResuming = false) => {
    if (!ttsText.trim()) {
      showToast('कृपया बोलने के लिए कुछ टेक्स्ट या कहानी लिखें!', 'error');
      return;
    }

    const wordCount = ttsText.trim().split(/\s+/).filter(Boolean).length;
    if (!hasFullAccess) {
      if (!FREE_ALLOWED_ACCENTS.includes(selectedAccent) && selectedAccent !== 'clone-demo') {
        setShowUpgradeModal(true);
        return;
      }
      if (wordsUsedToday + wordCount > FREE_DAILY_WORD_LIMIT) {
        setShowUpgradeModal(true);
        showToast(
          `Free ट्रायल लिमिट (${FREE_DAILY_WORD_LIMIT} शब्द/दिन) पूरी हुई! लंबी कहानी के लिए PRO चुनें।`,
          'error'
        );
        return;
      }
    }

    handleStopSpeak();
    unlockAudioOnTap();
    await acquireWakeLock();
    const ctx = getAudioContext();
    cancelTtsRef.current = false;
    setIsGeneratingTts(true);

    let styleInstruction =
      'Say in a clear, natural Indian storytelling narrator voice with rich emotion';
    let chosenVoiceName = selectedGenderVoice === 'female' ? 'Aoede' : 'Charon';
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
      const preset = ACCENT_PRESETS.find((p) => p.id === selectedAccent);
      if (preset) {
        styleInstruction = preset.styleInstruction;
        chosenVoiceName =
          selectedGenderVoice === 'female'
            ? preset.femaleVoice || 'Aoede'
            : preset.voiceName;
      }
    }

    const processedText = dialectFlavor
      ? applyDialectTouch(ttsText, activeAccentId)
      : ttsText;

    const chunks =
      isResuming && resumeState?.chunks
        ? resumeState.chunks
        : splitStoryIntoChunks(processedText, chunkSizeLimit);
    const generatedBuffers =
      isResuming && resumeState?.buffers ? [...resumeState.buffers] : [];
    const startIndex = isResuming && resumeState ? resumeState.nextIndex : 0;

    if (!isResuming) {
      setResumeState(null);
    }

    try {
      if (chunks.length === 0) {
        throw new Error('Empty text');
      }

      for (let i = startIndex; i < chunks.length; i++) {
        if (cancelTtsRef.current) break;

        setChunkProgress({
          current: i + 1,
          total: chunks.length,
          status:
            chunks.length > 1
              ? `भाग ${i + 1} / ${chunks.length} रिकॉर्ड हो रहा है (~10s)...`
              : 'AI आवाज़ तैयार हो रही है...'
        });

        const fullPrompt = `${styleInstruction}: ${chunks[i]}`;
        const { audioData, sampleRate } = await fetchGeminiNeuralTTS(
          fullPrompt,
          chosenVoiceName,
          (waitSec) => {
            setChunkProgress({
              current: i + 1,
              total: chunks.length,
              status: `Google Free Limit कूलडाउन: ${waitSec}s में भाग ${i + 1}/${chunks.length} बनेगा...`
            });
          },
          customApiKey,
          i
        );

        const partBuffer = base64Pcm16ToAudioBuffer(audioData, sampleRate, ctx);
        generatedBuffers.push(partBuffer);

        publishMergedBuffers(generatedBuffers, chunks.length, ctx);
      }

      if (generatedBuffers.length === 0) {
        showToast('आवाज़ बनाना रोक दिया गया।', 'info');
        return;
      }

      const finalMerged = publishMergedBuffers(generatedBuffers, chunks.length, ctx);

      if (generatedBuffers.length < chunks.length) {
        setResumeState({
          chunks,
          buffers: generatedBuffers,
          nextIndex: generatedBuffers.length
        });
        showToast(
          `भाग 1 से ${generatedBuffers.length} सेव हो गए हैं! आगे बढ़ाने के लिए Resume दबाएं।`,
          'info'
        );
      } else {
        setResumeState(null);
        if (!hasFullAccess) {
          const updatedWords = wordsUsedToday + wordCount;
          setWordsUsedToday(updatedWords);
          try {
            localStorage.setItem('desivoice_words_used', String(updatedWords));
          } catch {}
        }
        await playTtsAudioBuffer(finalMerged, clonedVoice || null);
        showToast(
          `पूरी कहानी (${Math.round(finalMerged.duration)} सेकंड) तैयार है! नीचे MP3 या WAV सेव करें।`,
          'success'
        );
      }
    } catch (err) {
      if (generatedBuffers.length > 0) {
        publishMergedBuffers(generatedBuffers, chunks.length, ctx);
        setResumeState({
          chunks,
          buffers: generatedBuffers,
          nextIndex: generatedBuffers.length
        });
        showToast(
          `${generatedBuffers.length} भाग सुरक्षित सेव कर दिए गए हैं! (${err.message || 'API Limit'})`,
          'error'
        );
      } else {
        showToast(
          err.message || 'आवाज़ बनाने में दिक्कत आई। कृपया API कोटा या नेटवर्क चेक करें।',
          'error'
        );
      }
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
      status: 'तैयार भागों को सुरक्षित सेव किया जा रहा है...'
    }));
  };

  const handleStopSpeak = () => {
    if (ttsSourceNodeRef.current) {
      try {
        ttsSourceNodeRef.current.stop();
      } catch {}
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
      const warmthGain = activeClone ? activeClone.warmth : selectedAccent === 'haryanvi' ? 4 : 2;
      const clarityGain = activeClone ? activeClone.clarity : 3;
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
      a.download = `DesiVoice_Bharat_${selectedAccent}_${Date.now()}.wav`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('AI आवाज़ (.WAV) आपकी टोन के साथ डाउनलोड हो गई!', 'success');
    } catch {
      showToast('WAV सेव करने में दिक्कत आई।', 'error');
    }
  };

  const handleDownloadTtsMp3 = async () => {
    if (!lastTtsBuffer || isExportingTtsMp3) return;
    setIsExportingTtsMp3(true);
    try {
      const activeClone = clonedVoices.find((c) => c.id === selectedAccent);
      const warmthGain = activeClone ? activeClone.warmth : selectedAccent === 'haryanvi' ? 4 : 2;
      const clarityGain = activeClone ? activeClone.clarity : 3;
      const styledBuf = await renderStyledTtsBuffer(
        lastTtsBuffer,
        ttsPitch,
        ttsRate,
        warmthGain,
        clarityGain
      );
      const mp3Blob = await audioBufferToMp3(styledBuf, 128);
      const url = URL.createObjectURL(mp3Blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `DesiVoice_Bharat_${selectedAccent}_${Date.now()}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('AI आवाज़ (.MP3) आपकी टोन के साथ डाउनलोड हो गई!', 'success');
    } catch (err) {
      showToast(err.message || 'MP3 बनाने में दिक्कत आई, कृपया WAV सेव करें।', 'error');
    } finally {
      setIsExportingTtsMp3(false);
    }
  };

  // --- UPGRADED VOICE SAMPLE & CLONING SYSTEM 2.0 ---
  const processCloneAudioSample = (decodedBuffer, sourceLabel) => {
    setCloneSampleBuffer(decodedBuffer);
    setAudioBuffer(decodedBuffer);
    setAudioSourceLabel(sourceLabel);
    setIsAnalyzingClone(true);

    setTimeout(() => {
      const profile = analyzeVoiceSampleDSP(decodedBuffer);
      setScannedVoiceProfile(profile);
      setDetectedPitchFactor(profile.pitch);
      setCloneProgress(100);
      setIsAnalyzingClone(false);
      showToast(`आवाज़ स्कैन सफल: ${profile.toneLabel}! अब सैंपल सुनें या सेव करें।`, 'success');
    }, 800);
  };

  const playRecordedCloneSample = () => {
    if (!cloneSampleBuffer) return;
    const ctx = getAudioContext();
    if (activeSourceNodeRef.current) {
      try {
        activeSourceNodeRef.current.stop();
      } catch {}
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
            showToast('सैंपल बहुत छोटा है! कृपया कम से कम 3-5 सेकंड साफ़ बोलें।', 'error');
            return;
          }
          processCloneAudioSample(decoded, `मेरा वॉइस सैंपल (${Math.round(decoded.duration)}s)`);
        } catch {
          showToast('रिकॉर्डिंग डिकोड नहीं हो पाई। कृपया दोबारा बोलें या ऑडियो अपलोड करें।', 'error');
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
      showToast('माइक की अनुमति नहीं मिली! आप ऑडियो फ़ाइल अपलोड करके भी क्लोन बना सकते हैं।', 'error');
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
        showToast(`"${file.name}" वॉइस एडिटर में लोड हो गई!`, 'success');
      }
    } catch {
      showToast('ऑडियो फ़ाइल पढ़ने में दिक्कत आई। कृपया WAV, MP3 या M4A चुनें।', 'error');
    }
  };

  const saveClonedProfile = () => {
    if (!hasFullAccess) {
      setShowUpgradeModal(true);
      showToast('कस्टम AI वॉइस क्लोन सेव करने के लिए PRO प्लान या Admin PIN अनलॉक करें!', 'info');
      return;
    }
    if (!scannedVoiceProfile && !cloneSampleBuffer) {
      showToast('पहले माइक से 4-10 सेकंड अपनी आवाज़ रिकॉर्ड करें या ऑडियो सैंपल अपलोड करें!', 'error');
      return;
    }

    const trimmed = newCloneName.trim() || `मेरी क्लोन आवाज़ #${clonedVoices.length}`;
    const presetObj =
      ACCENT_PRESETS.find((p) => p.id === cloneBaseAccent) || ACCENT_PRESETS[0];

    const profile = scannedVoiceProfile || {
      f0Hz: 130,
      pitch: detectedPitchFactor,
      warmth: 6,
      clarity: 5,
      voiceName: presetObj.voiceName,
      toneLabel: 'कस्टम क्लोन टोन',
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
      createdAt: new Date().toLocaleDateString('hi-IN')
    };

    const updatedList = [newVoice, ...clonedVoices];
    setClonedVoices(updatedList);
    try {
      localStorage.setItem('desivoice_cloned_voices_v2', JSON.stringify(updatedList));
    } catch {}

    setSelectedAccent(newVoice.id);
    setTtsPitch(newVoice.pitch);
    setTtsRate(newVoice.rate);
    setNewCloneName('');
    setCloneProgress(0);
    showToast(`"${trimmed}" (${profile.toneLabel}) परमानेंट सेव हो गई!`, 'success');
    setActiveTab('tts');
  };

  const deleteClonedProfile = (idToRemove, e) => {
    e.stopPropagation();
    const updated = clonedVoices.filter((c) => c.id !== idToRemove);
    setClonedVoices(updated);
    try {
      localStorage.setItem('desivoice_cloned_voices_v2', JSON.stringify(updated));
    } catch {}
    if (selectedAccent === idToRemove) {
      setSelectedAccent('hindi');
    }
    showToast('क्लोन आवाज़ हटा दी गई।', 'info');
  };

  const startEditorRecording = async () => {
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
          setAudioSourceLabel('मेरी लाइव रिकॉर्डिंग');
          showToast('रिकॉर्डिंग लोड हो गई! नीचे इफ़ेक्ट्स लगाकर सुनें।', 'success');
        } catch {
          showToast('रिकॉर्डिंग प्रोसेस करने में समस्या आई।', 'error');
        }
      };

      recorder.start();
      setIsRecordingEditor(true);
    } catch {
      showToast('माइक उपलब्ध नहीं है। टेस्ट सैंपल या फ़ाइल अपलोड का उपयोग करें!', 'error');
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
    setAudioSourceLabel('टेस्ट वोकल सैंपल (Demo)');
    showToast('टेस्ट वोकल सैंपल लोड हो गया!', 'info');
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
      showToast('पहले अपनी आवाज़ रिकॉर्ड करें या फ़ाइल लोड करें!', 'error');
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
      try {
        activeSourceNodeRef.current.stop();
      } catch {}
      activeSourceNodeRef.current = null;
    }
    setIsPlayingEdited(false);
  };

  const downloadEnhancedWav = async () => {
    if (!audioBuffer) {
      showToast('डाउनलोड करने के लिए पहले कोई ऑडियो रिकॉर्ड या लोड करें!', 'error');
      return;
    }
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

      showToast('आपकी एडिट की हुई HD आवाज़ (.WAV) डाउनलोड हो गई!', 'success');
    } catch {
      showToast('ऑडियो एक्सपोर्ट करने में त्रुटि आई।', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const downloadEnhancedMp3 = async () => {
    if (!audioBuffer || isExportingEditorMp3) {
      if (!audioBuffer) showToast('डाउनलोड करने के लिए पहले कोई ऑडियो रिकॉर्ड या लोड करें!', 'error');
      return;
    }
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
      const mp3Blob = await audioBufferToMp3(renderedBuffer, 128);
      const url = URL.createObjectURL(mp3Blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `DesiVoice_Enhanced_${Date.now()}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showToast('आपकी एडिट की हुई HD आवाज़ (.MP3) डाउनलोड हो गई!', 'success');
    } catch (err) {
      showToast(err.message || 'MP3 एक्सपोर्ट करने में त्रुटि आई।', 'error');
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
      showToast('स्टूडियो प्रीसेट लागू हो गया!', 'success');
    }
  };

  const filteredAccents =
    regionFilter === 'all'
      ? ACCENT_PRESETS
      : ACCENT_PRESETS.filter((a) => a.region === regionFilter);

  const activePresetObj = ACCENT_PRESETS.find((p) => p.id === selectedAccent);
  const clonePresetObj =
    ACCENT_PRESETS.find((p) => p.id === cloneBaseAccent) || ACCENT_PRESETS[0];

  const estimatedChunks = splitStoryIntoChunks(ttsText, chunkSizeLimit).length;
  const currentUiLangObj = UI_LANGUAGES.find((l) => l.id === uiLang) || UI_LANGUAGES[0];
  const personalKeyCount = (customApiKey || '')
    .split(/[\n,]+/)
    .map((k) => k.replace(/['"\s]/g, '').trim())
    .filter((k) => k.startsWith('AIza')).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex justify-center items-start sm:py-6 font-sans selection:bg-amber-500 selection:text-slate-950">
      <div className="w-full max-w-md min-h-screen bg-slate-900 sm:rounded-[2.5rem] sm:border-[6px] sm:border-slate-800 shadow-2xl flex flex-col justify-between relative overflow-hidden pb-4">
        <div>
          <div className="bg-slate-950/80 px-5 pt-2.5 pb-2 flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-amber-400" /> All-India Voice Studio
            </span>
            <div className="flex items-center gap-2">
              {isAdminUnlocked ? (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-extrabold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> ADMIN VIP (UNLIMITED)
                </span>
              ) : (
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[10px] font-extrabold flex items-center gap-1 shadow"
                >
                  <Crown className="w-3 h-3" /> FREE: {Math.max(0, FREE_DAILY_WORD_LIMIT - wordsUsedToday)} शब्द • PRO लें
                </button>
              )}
            </div>
          </div>

          <header className="px-5 py-3.5 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border-b border-slate-800/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-600/25 shrink-0">
                <Radio className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-1.5">
                  DesiVoice AI
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md font-semibold">
                    BHARAT 3.0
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

        <main className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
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

                <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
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

                {clonedVoices.length > 0 && (
                  <div className="pt-2.5">
                    <p className="text-[11px] text-slate-400 mb-1.5 flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-400" /> Cloned Voices (Permanent Saved):
                    </p>
                    <div className="space-y-1.5">
                      {clonedVoices.map((cv) => {
                        const isSelected = selectedAccent === cv.id;
                        return (
                          <div
                            key={cv.id}
                            onClick={() => handleSelectVoiceCard(cv.id, true)}
                            className={`cursor-pointer px-3.5 py-2.5 rounded-xl border flex items-center justify-between transition-all ${
                              isSelected
                                ? 'bg-emerald-950/40 border-emerald-500 text-white'
                                : 'bg-slate-800/40 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 font-bold text-xs">
                                AI
                              </div>
                              <div>
                                <div className="text-xs font-semibold">{cv.name}</div>
                                <div className="text-[10px] text-slate-400">
                                  {cv.toneLabel || `Style: ${cv.accentStyle}`} • Pitch: {cv.pitch}x
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {isSelected && (
                                <span className="text-[10px] bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                                  Active
                                </span>
                              )}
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
                      ✨ {activePresetObj.name.split(' ')[0]} {ui.sample}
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
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                  <span className="text-xs font-semibold text-white">
                    {ui.voiceType}
                  </span>
                  <div className="flex gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
                    <button
                      onClick={() => setSelectedGenderVoice('male')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                        selectedGenderVoice === 'male'
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {ui.male}
                    </button>
                    <button
                      onClick={() => setSelectedGenderVoice('female')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                        selectedGenderVoice === 'female'
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {ui.female}
                    </button>
                  </div>
                </div>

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
                {isGeneratingTts && (
                  <div className="p-3.5 rounded-2xl bg-slate-950 border border-amber-500/40 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-amber-300 font-semibold flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        {chunkProgress.status || 'AI आवाज़ तैयार हो रही है...'}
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
                      <span className="text-[10px] text-slate-400">
                        हर तैयार भाग अपने आप सेव हो रहा है
                      </span>
                      {chunkProgress.current >= 1 && (
                        <button
                          onClick={handleCancelLongGeneration}
                          className="text-[10px] px-2.5 py-1 rounded-lg bg-rose-600/20 text-rose-300 border border-rose-500/40 font-semibold"
                        >
                          रोकें व सेव रखें
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {resumeState && !isGeneratingTts && (
                  <div className="p-3 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 flex items-center justify-between gap-2">
                    <div className="text-xs">
                      <div className="font-bold text-emerald-300">
                        ✅ भाग 1 से {resumeState.nextIndex} सुरक्षित सेव हैं!
                      </div>
                      <div className="text-[10px] text-slate-300">
                        बाकी बचे भाग ({resumeState.nextIndex + 1} से {resumeState.chunks.length}) यहीं से जोड़ें
                      </div>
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
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                        <div className="text-[10px] text-emerald-400 font-semibold mb-1.5 flex items-center justify-between">
                          <span>
                            🔊 Audio ({Math.round(lastTtsBuffer.duration)}s)
                          </span>
                          <span>{audioSourceLabel}</span>
                        </div>
                        <audio
                          ref={htmlAudioRef}
                          controls
                          src={ttsAudioUrl}
                          className="w-full h-9"
                        />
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
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> MP3 बन रहा...
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" /> {ui.saveMp3 || 'MP3 सेव'}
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
                          showToast('AI आवाज़ वॉइस एडिटर में खुल गई है!', 'info');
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
                  <Sparkles className="w-4 h-4" /> AI वॉइस सैंपल स्कैनर 2.0 (Real Hz + EQ Clone)
                </h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  माइक दबाकर 5 से 10 सेकंड तक साफ़ आवाज़ में सैंपल बोलें या अपनी रिकॉर्डिंग अपलोड करें। नया इंजन आपकी असली फ्रीक्वेंसी (Hz), बेस और क्लैरिटी नापकर परमानेंट क्लोन तैयार करेगा!
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2.5">
                <label className="text-xs font-semibold text-slate-300 block">
                  1. क्लोन आवाज़ की भाषा / लहजा चुनें:
                </label>
                <select
                  value={cloneBaseAccent}
                  onChange={(e) => setCloneBaseAccent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:border-emerald-500 focus:outline-none"
                >
                  {ACCENT_PRESETS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {item.badge}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3 text-center">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  2. माइक में यह सैंपल लाइन आराम से बोलें (5–10 सेकंड)
                </p>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-amber-300 font-medium leading-relaxed">
                  "{clonePresetObj.sample}"
                </div>

                {isRecordingClone && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-[10px] text-emerald-300 font-semibold">
                      <span>🎙️ लाइव माइक लेवल: {cloneMicLevel}%</span>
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
                    <RefreshCw className="w-4 h-4 animate-spin" /> आवाज़ की फ्रीक्वेंसी (Hz) और बेस स्कैन हो रहा है...
                  </div>
                )}

                <div className="flex gap-2.5 justify-center pt-1">
                  {!isRecordingClone ? (
                    <button
                      onClick={startCloneRecording}
                      className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                    >
                      <Mic className="w-4 h-4" /> सैंपल रिकॉर्ड करें (10s)
                    </button>
                  ) : (
                    <button
                      onClick={stopCloneRecording}
                      className="flex-1 py-3 px-4 rounded-xl bg-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 animate-pulse"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" /> पूरा बोला — रोकें
                    </button>
                  )}

                  <label className="py-3 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                    <Upload className="w-4 h-4 text-amber-400" /> सैंपल अपलोड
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
                        ✅ {scannedVoiceProfile ? scannedVoiceProfile.toneLabel : 'सैंपल तैयार है'}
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
                          <Square className="w-3 h-3 fill-current" /> रोकें
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-current" /> सैंपल सुनें
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-300">
                    3. क्लोन आवाज़ का नाम रखें:
                  </label>
                  <span className="text-[11px] text-emerald-400 font-medium">
                    Fine Pitch: {detectedPitchFactor}x
                  </span>
                </div>

                <input
                  type="text"
                  value={newCloneName}
                  onChange={(e) => setNewCloneName(e.target.value)}
                  placeholder={`जैसे: मेरी ${clonePresetObj.name.split(' ')[0]} स्टोरी आवाज़`}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:outline-none text-xs text-white"
                />

                <button
                  onClick={saveClonedProfile}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md"
                >
                  <CheckCircle2 className="w-4 h-4" /> क्लोन आवाज़ परमानेंट सेव करें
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
                      <Sliders className="w-4 h-4 text-amber-400" /> अपनी आवाज़ एडिट और बेहतर करें
                    </h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Loaded: <span className="text-amber-300 font-medium">{audioSourceLabel}</span>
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
                      <Mic className="w-4 h-4" /> अपनी आवाज़ रिकॉर्ड करें
                    </button>
                  ) : (
                    <button
                      onClick={stopEditorRecording}
                      className="py-2.5 px-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 animate-pulse"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" /> रिकॉर्डिंग रोकें
                    </button>
                  )}

                  <label className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                    <Upload className="w-4 h-4 text-emerald-400" /> ऑडियो फ़ाइल खोलें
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
                  1-Tap Studio Voice Enhancer Presets
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => applyEditorPreset('podcast')}
                    className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-left"
                  >
                    <div className="text-xs font-bold text-amber-300">🎙️ HD Studio Podcast</div>
                    <div className="text-[10px] text-slate-400">साफ़, क्रिस्प और प्रोफेशनल आवाज़</div>
                  </button>
                  <button
                    onClick={() => applyEditorPreset('haryanviBass')}
                    className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-left"
                  >
                    <div className="text-xs font-bold text-orange-400">🔥 देसी भारी बेस (Heavy)</div>
                    <div className="text-[10px] text-slate-400">दमदार हरियाणवी/साउथ मास टोन</div>
                  </button>
                  <button
                    onClick={() => applyEditorPreset('punjabiFolk')}
                    className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-left"
                  >
                    <div className="text-xs font-bold text-emerald-400">🎵 फोक वोकल चमक</div>
                    <div className="text-[10px] text-slate-400">हाई क्लैरिटी + हल्का स्टूडियो इको</div>
                  </button>
                  <button
                    onClick={() => applyEditorPreset('clean')}
                    className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 text-left"
                  >
                    <div className="text-xs font-bold text-sky-400">✨ नेचुरल क्लीन वॉइस</div>
                    <div className="text-[10px] text-slate-400">बिना इको के साफ़ नेचुरल आवाज़</div>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Music className="w-3.5 h-3.5 text-amber-400" /> मैनुअल आवाज़ मिक्सर (EQ & Pitch)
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
                    <span className="text-slate-300">आवाज़ की पिच / टोन (Pitch & Speed)</span>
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
                    <span className="text-slate-300">आवाज़ में भारीपन (Bass Boost)</span>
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
                    <span className="text-slate-300">साफ़ और क्रिस्प आवाज़ (HD Clarity)</span>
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
                    <span className="text-slate-300">स्टूडियो गूंज (Studio Echo / Reverb)</span>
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
                  <span className="text-xs text-slate-300">ऑटो लेवलर और नॉइज़ बैलेंस (Compressor)</span>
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
                      <Play className="w-4 h-4 fill-current" /> एडिटेड आवाज़ सुनें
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
                        <Loader2 className="w-4 h-4 animate-spin" /> MP3 बन रहा...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" /> MP3 डाउनलोड
                      </>
                    )}
                  </button>

                  <button
                    onClick={downloadEnhancedWav}
                    disabled={isExporting}
                    className="py-3 px-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" /> {isExporting ? 'WAV बन रहा...' : 'WAV डाउनलोड'}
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
                  यहाँ से आप पूरी ऐप के बटन व मेनू की भाषा (10 भारतीय भाषाएं + English) बदल सकते हैं और कई API Keys भी एक साथ लगा सकते हैं।
                </p>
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

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2">
                <label className="text-xs font-bold text-white flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-emerald-400" /> {ui.apiKeyLabel}
                </label>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  यहाँ आप कॉमा (`,`) लगाकर 1 से 15+ फ्री Gemini API Keys डाल सकते हैं। खाली छोड़ने पर Vercel सर्वर की सभी 13 Keys ऑटो-रोटेशन से चलेंगी!
                </p>
                <textarea
                  rows={2}
                  value={customApiKey}
                  onChange={(e) => handleSaveCustomKey(e.target.value)}
                  placeholder="AIzaKey1, AIzaKey2... (खाली छोड़ने पर Vercel सर्वर की सभी Keys चलेंगी)"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:outline-none text-xs text-white resize-y"
                />
                {personalKeyCount > 0 && (
                  <div className="flex items-center justify-between text-[11px] text-emerald-400 pt-1">
                    <span>✅ {personalKeyCount} Direct Keys Auto-Rotation Active!</span>
                    <button
                      onClick={() => handleSaveCustomKey('')}
                      className="text-rose-400 underline"
                    >
                      हटाएं (Use Server Keys)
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
                    onClick={() => setChunkSizeLimit(1200)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold ${
                      chunkSizeLimit === 1200
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    ⚡ Turbo (1200 अक्षर/भाग)
                  </button>
                  <button
                    onClick={() => setChunkSizeLimit(700)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold ${
                      chunkSizeLimit === 700
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    🛡️ Safe (700 अक्षर/भाग)
                  </button>
                </div>
              </div>

              <button
                onClick={handleForceCacheRefresh}
                className="w-full py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-amber-300 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> {ui.cacheResetBtn}
              </button>

              <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-amber-500/30 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> ओनर Admin VIP मोड (Unlimited Access)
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
                      placeholder="4-अंकों का Admin PIN डालें"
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
                    <span>सभी 18 भाषाएं, क्लोन व अनलिमिटेड स्टोरी अनलॉक हैं।</span>
                    <button
                      onClick={handleLockAdminMode}
                      className="text-rose-400 underline font-semibold shrink-0 ml-2"
                    >
                      Free मोड टेस्ट करें
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-2.5 text-[11px] text-slate-400">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-slate-300">BHARAT 3.0 टिप:</strong> अब आपकी क्लोन की हुई आवाज़ की टोन/बेस सीधे <strong>.MP3</strong> और <strong>.WAV</strong> डाउनलोड फाइलों में भी सेव होती है!
            </span>
          </div>
        </main>

        <nav className="bg-slate-950/95 border-t border-slate-800 px-2 py-2.5 grid grid-cols-4 gap-1.5">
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
          <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-amber-500/40 shadow-2xl p-5 space-y-4 relative">
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center space-y-1">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-extrabold">
                  <Crown className="w-3.5 h-3.5" /> DESIVOICE BHARAT PRO
                </span>
                <h3 className="text-base font-extrabold text-white pt-1">
                  सारी 18 भाषाएं + लंबी कहानी अनलॉक करें
                </h3>
                <p className="text-xs text-slate-400">
                  16+ मिनट नॉन-स्टॉप YouTube कहानी, AI वॉइस क्लोन और HD MP3/WAV डाउनलोड!
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-3 rounded-2xl bg-slate-800/70 border border-slate-700 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">🔥 7-दिन ट्रायल पास</div>
                    <div className="text-[10px] text-slate-400">सभी 18 भाषाएं + लंबी स्टोरी</div>
                  </div>
                  <span className="text-sm font-extrabold text-amber-300">₹49 / हफ़्ता</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-600/20 border-2 border-amber-500 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] bg-amber-500 text-slate-950 font-extrabold px-2 py-0.5 rounded-full">
                      MOST POPULAR
                    </span>
                    <div className="text-xs font-bold text-white mt-1">⭐ क्रिएटर PRO (महीना)</div>
                    <div className="text-[10px] text-slate-300">अनलिमिटेड स्टोरी + वॉइस क्लोन + MP3</div>
                  </div>
                  <span className="text-base font-extrabold text-amber-300">₹199 / माह</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-800/70 border border-slate-700 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">👑 स्टूडियो MAX (सालाना)</div>
                    <div className="text-[10px] text-slate-400">सिर्फ ₹125/माह • फुल कमर्शियल राइट्स</div>
                  </div>
                  <span className="text-sm font-extrabold text-emerald-300">₹1,499 / साल</span>
                </div>
              </div>

              <button
                onClick={() =>
                  showToast('जल्द ही UPI (GPay / PhonePe) ऑटो-पेमेंट लिंक लाइव हो रहा है!', 'info')
                }
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs shadow-lg"
              >
                UPI से अभी PRO चालू करें
              </button>

              <div className="pt-2 border-t border-slate-800 space-y-1.5">
                <p className="text-[10px] text-slate-400 text-center">
                  Admin / VIP एक्सेस PIN है? नीचे डालकर अनलॉक करें:
                </p>
                <div className="flex gap-2">
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="PIN डालें"
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:border-amber-500 focus:outline-none text-center tracking-widest"
                  />
                  <button
                    onClick={handleUnlockPin}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs"
                  >
                    Unlock
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
