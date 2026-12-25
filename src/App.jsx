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
  Languages
} from 'lucide-react';

// --- MULTILINGUAL APP UI DICTIONARY (12 LANGUAGES: ENGLISH + MAJOR INDIAN SCRIPTS) ---
const UI_LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'ur', label: 'Urdu', native: 'اردو' }
];

const UI_TEXT = {
  en: {
    subtitle: 'Kashmir to Kanyakumari • 18 Voices • Smart Resume',
    step1Voice: '1. Select Indian Language / Dialect',
    voiceCloneBtn: 'Voice Clone',
    yourClones: 'Your Cloned Voices:',
    step2Text: '2. Enter Text or Full Story',
    sampleBtn: 'Sample',
    placeholder: 'Type or paste your text or long YouTube story in any Indian language...',
    chars: 'chars',
    fastParts: 'parts (Fast)',
    clearBtn: 'Clear',
    voiceType: 'AI Voice Gender',
    male: 'Male',
    female: 'Female',
    dialectTouch: 'Auto Desi Dialect Touch',
    dialectHint: 'Keep OFF for clean stories, ON for regional desi slang',
    pitch: 'Pitch / Depth',
    speed: 'Speed',
    autoSaveNote: 'Every generated part auto-saves safely',
    stopAndSave: 'Pause & Keep',
    savedPartsTitle: 'Parts safely saved!',
    savedPartsSub: 'Continue generating remaining parts from here',
    resumeBtn: 'Resume',
    generatingBtn: 'Generating Audio...',
    buildFullStory: 'Generate Full Story',
    partsWord: 'Parts',
    speakNow: 'Speak Now (Generate)',
    stopSpeak: 'Stop Playing',
    readyAudio: 'Ready Audio',
    secWord: 'sec',
    replayBtn: 'Replay',
    saveWavBtn: 'Save WAV',
    editVoiceBtn: 'Edit Voice',
    cloneTitle: 'AI Voice Cloning (18 Indian Languages)',
    cloneDesc: 'Pick a language, record a 5-sec mic sample or upload audio to create your custom voice clone!',
    cloneStep1: '1. Choose Base Language / Accent:',
    cloneStep2: '2. Speak this sample line into Mic (5 sec)',
    scanningVoice: 'Scanning your voice profile...',
    recordMic: 'Record with Mic',
    stopRec: 'Stop Recording',
    uploadAudio: 'Upload Audio',
    cloneStep3: '3. Name your cloned voice:',
    clonePlaceholder: 'e.g., My Storyteller Voice',
    saveCloneBtn: 'Save & Use Cloned Voice',
    editorTitle: 'Studio Voice Editor & Enhancer',
    recordOwn: 'Record Your Voice',
    openAudioFile: 'Open Audio File',
    presetsLabel: '1-Tap Studio Voice Enhancer Presets',
    manualMixer: 'Manual Voice Mixer (EQ & Pitch)',
    bassBoost: 'Bass Boost (Depth)',
    hdClarity: 'HD Vocal Clarity',
    studioEcho: 'Studio Echo / Reverb',
    compressorLabel: 'Auto Leveler & Compressor',
    playEdited: 'Play Edited Audio',
    savingBtn: 'Saving...',
    downloadWav: 'Download WAV',
    tipStrong: 'Smart Story Tip:',
    tipBody: 'Every part auto-saves immediately. Even if Free API quota pauses, your audio stays ready to download & Resume!',
    tabTts: 'Speak (18)',
    tabClone: 'Voice Clone',
    tabEditor: 'Voice Editor',
    noAudioLoaded: 'No audio loaded yet'
  },
  hi: {
    subtitle: 'कश्मीर से कन्याकुमारी • 18 भाषाएं • Smart Resume',
    step1Voice: '1. भारत की भाषा / बोली चुनें',
    voiceCloneBtn: 'वॉइस क्लोन',
    yourClones: 'आपकी क्लोन की हुई आवाज़ें:',
    step2Text: '2. टेक्स्ट या पूरी कहानी पेस्ट करें',
    sampleBtn: 'सैंपल',
    placeholder: 'यहाँ किसी भी भारतीय भाषा में टेक्स्ट या लंबी YouTube कहानी पेस्ट करें...',
    chars: 'अक्षर',
    fastParts: 'बड़े भाग (Fast)',
    clearBtn: 'साफ़ करें',
    voiceType: 'आवाज़ का प्रकार (AI Voice)',
    male: 'पुरुष (Male)',
    female: 'महिला (Female)',
    dialectTouch: 'ऑटो देसी तड़का (Dialect Touch)',
    dialectHint: 'हिंदी कहानी के लिए OFF रखें, ठेठ देसी रील्स के लिए ON करें',
    pitch: 'भारीपन (Pitch)',
    speed: 'रफ़्तार (Speed)',
    autoSaveNote: 'हर तैयार भाग अपने आप सेव हो रहा है',
    stopAndSave: 'रोकें व सेव रखें',
    savedPartsTitle: 'भाग सुरक्षित सेव हैं!',
    savedPartsSub: 'बाकी बचे भाग यहीं से आगे जोड़ें',
    resumeBtn: 'Resume',
    generatingBtn: 'आवाज़ बन रही है...',
    buildFullStory: 'पूरी कहानी बनाएं',
    partsWord: 'भाग',
    speakNow: 'आवाज़ में सुनें (Speak Now)',
    stopSpeak: 'बोलना रोकें (Stop)',
    readyAudio: 'तैयार ऑडियो',
    secWord: 'सेकंड',
    replayBtn: 'फिर सुनें',
    saveWavBtn: 'WAV सेव',
    editVoiceBtn: 'एडिट करें',
    cloneTitle: 'AI वॉइस क्लोनिंग (18 भारतीय भाषाएं)',
    cloneDesc: 'अपनी पसंद की भाषा चुनें, माइक दबाकर सैंपल बोलें या ऑडियो अपलोड करें। ऐप आपकी आवाज़ स्कैन करके क्लोन तैयार कर देगा!',
    cloneStep1: '1. क्लोन आवाज़ की भाषा / लहजा चुनें:',
    cloneStep2: '2. माइक में यह सैंपल लाइन बोलें (5 सेकंड)',
    scanningVoice: 'आपकी आवाज़ स्कैन हो रही है...',
    recordMic: 'माइक से रिकॉर्ड करें',
    stopRec: 'रिकॉर्डिंग रोकें',
    uploadAudio: 'ऑडियो अपलोड',
    cloneStep3: '3. क्लोन आवाज़ का नाम रखें:',
    clonePlaceholder: 'जैसे: मेरी स्टोरी आवाज़',
    saveCloneBtn: 'क्लोन आवाज़ सेव करें और इस्तेमाल करें',
    editorTitle: 'अपनी आवाज़ एडिट और बेहतर करें',
    recordOwn: 'अपनी आवाज़ रिकॉर्ड करें',
    openAudioFile: 'ऑडियो फ़ाइल खोलें',
    presetsLabel: '1-Tap Studio Voice Enhancer Presets',
    manualMixer: 'मैनुअल आवाज़ मिक्सर (EQ & Pitch)',
    bassBoost: 'आवाज़ में भारीपन (Bass Boost)',
    hdClarity: 'साफ़ और क्रिस्प आवाज़ (HD Clarity)',
    studioEcho: 'स्टूडियो गूंज (Studio Echo)',
    compressorLabel: 'ऑटो लेवलर और नॉइज़ बैलेंस',
    playEdited: 'एडिटेड आवाज़ सुनें',
    savingBtn: 'सेव हो रहा...',
    downloadWav: 'WAV डाउनलोड',
    tipStrong: 'Fast Long Story टिप:',
    tipBody: 'हर भाग बनते ही अपने आप सुरक्षित सेव हो जाता है। Free API लिमिट आने पर भी आवाज़ डाउनलोड व Resume के लिए तैयार मिलेगी!',
    tabTts: 'बोलो (18 भाषा)',
    tabClone: 'वॉइस क्लोन',
    tabEditor: 'वॉइस एडिटर',
    noAudioLoaded: 'कोई ऑडियो लोड नहीं है'
  },
  pa: {
    subtitle: 'ਕਸ਼ਮੀਰ ਤੋਂ ਕੰਨਿਆਕੁਮਾਰੀ • 18 ਭਾਸ਼ਾਵਾਂ • Smart Resume',
    step1Voice: '1. ਭਾਰਤੀ ਭਾਸ਼ਾ / ਬੋਲੀ ਚੁਣੋ',
    voiceCloneBtn: 'ਵੌਇਸ ਕਲੋਨ',
    yourClones: 'ਤੁਹਾਡੀਆਂ ਕਲੋਨ ਕੀਤੀਆਂ ਆਵਾਜ਼ਾਂ:',
    step2Text: '2. ਟੈਕਸਟ ਜਾਂ ਪੂਰੀ ਕਹਾਣੀ ਪੇਸਟ ਕਰੋ',
    sampleBtn: 'ਸੈਂਪਲ',
    placeholder: 'ਇੱਥੇ ਕਿਸੇ ਵੀ ਭਾਸ਼ਾ ਵਿੱਚ ਟੈਕਸਟ ਜਾਂ ਲੰਬੀ YouTube ਕਹਾਣੀ ਪੇਸਟ ਕਰੋ...',
    chars: 'ਅੱਖਰ',
    fastParts: 'ਭਾਗ (Fast)',
    clearBtn: 'ਸਾਫ਼ ਕਰੋ',
    voiceType: 'ਆਵਾਜ਼ ਦੀ ਕਿਸਮ (AI Voice)',
    male: 'ਮਰਦ (Male)',
    female: 'ਔਰਤ (Female)',
    dialectTouch: 'ਆਟੋ ਦੇਸੀ ਤੜਕਾ (Dialect Touch)',
    dialectHint: 'ਸਾਫ਼ ਕਹਾਣੀ ਲਈ OFF ਰੱਖੋ, ਦੇਸੀ ਰੀਲਜ਼ ਲਈ ON ਕਰੋ',
    pitch: 'ਭਾਰੀਪਨ (Pitch)',
    speed: 'ਰਫ਼ਤਾਰ (Speed)',
    autoSaveNote: 'ਹਰ ਤਿਆਰ ਭਾਗ ਆਪਣੇ ਆਪ ਸੇਵ ਹੋ ਰਿਹਾ ਹੈ',
    stopAndSave: 'ਰੋਕੋ ਤੇ ਸੇਵ ਰੱਖੋ',
    savedPartsTitle: 'ਭਾਗ ਸੁਰੱਖਿਅਤ ਸੇਵ ਹਨ!',
    savedPartsSub: 'ਬਾਕੀ ਬਚੇ ਭਾਗ ਇੱਥੋਂ ਅੱਗੇ ਜੋੜੋ',
    resumeBtn: 'Resume',
    generatingBtn: 'ਆਵਾਜ਼ ਬਣ ਰਹੀ ਹੈ...',
    buildFullStory: 'ਪੂਰੀ ਕਹਾਣੀ ਬਣਾਓ',
    partsWord: 'ਭਾਗ',
    speakNow: 'ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ (Speak Now)',
    stopSpeak: 'ਰੋਕੋ (Stop)',
    readyAudio: 'ਤਿਆਰ ਆਡੀਓ',
    secWord: 'ਸਕਿੰਟ',
    replayBtn: 'ਫਿਰ ਸੁਣੋ',
    saveWavBtn: 'WAV ਸੇਵ',
    editVoiceBtn: 'ਐਡਿਟ ਕਰੋ',
    cloneTitle: 'AI ਵੌਇਸ ਕਲੋਨਿੰਗ (18 ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ)',
    cloneDesc: 'ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ, ਮਾਈਕ ਵਿੱਚ 5 ਸਕਿੰਟ ਬੋਲੋ ਜਾਂ ਆਡੀਓ ਅਪਲੋਡ ਕਰਕੇ ਆਪਣੀ ਆਵਾਜ਼ ਕਲੋਨ ਕਰੋ!',
    cloneStep1: '1. ਕਲੋਨ ਆਵਾਜ਼ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ:',
    cloneStep2: '2. ਮਾਈਕ ਵਿੱਚ ਇਹ ਲਾਈਨ ਬੋਲੋ (5 ਸਕਿੰਟ)',
    scanningVoice: 'ਤੁਹਾਡੀ ਆਵਾਜ਼ ਸਕੈਨ ਹੋ ਰਹੀ ਹੈ...',
    recordMic: 'ਮਾਈਕ ਨਾਲ ਰਿਕਾਰਡ ਕਰੋ',
    stopRec: 'ਰਿਕਾਰਡਿੰਗ ਰੋਕੋ',
    uploadAudio: 'ਆਡੀਓ ਅਪਲੋਡ',
    cloneStep3: '3. ਕਲੋਨ ਆਵਾਜ਼ ਦਾ ਨਾਮ ਰੱਖੋ:',
    clonePlaceholder: 'ਜਿਵੇਂ: ਮੇਰੀ ਪੰਜਾਬੀ ਆਵਾਜ਼',
    saveCloneBtn: 'ਕਲੋਨ ਆਵਾਜ਼ ਸੇਵ ਤੇ ਵਰਤੋਂ ਕਰੋ',
    editorTitle: 'ਆਪਣੀ ਆਵਾਜ਼ ਐਡਿਟ ਅਤੇ ਬਿਹਤਰ ਕਰੋ',
    recordOwn: 'ਆਪਣੀ ਆਵਾਜ਼ ਰਿਕਾਰਡ ਕਰੋ',
    openAudioFile: 'ਆਡੀਓ ਫਾਈਲ ਖੋਲ੍ਹੋ',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'ਮੈਨੁਅਲ ਆਵਾਜ਼ ਮਿਕਸਰ (EQ & Pitch)',
    bassBoost: 'ਆਵਾਜ਼ ਵਿੱਚ ਬੇਸ (Bass Boost)',
    hdClarity: 'ਸਾਫ਼ ਆਵਾਜ਼ (HD Clarity)',
    studioEcho: 'ਸਟੂਡੀਓ ਗੂੰਜ (Echo)',
    compressorLabel: 'ਆਟੋ ਲੈਵਲਰ ਤੇ ਕੰਪ੍ਰੈਸਰ',
    playEdited: 'ਐਡਿਟ ਕੀਤੀ ਆਵਾਜ਼ ਸੁਣੋ',
    savingBtn: 'ਸੇਵ ਹੋ ਰਿਹਾ...',
    downloadWav: 'WAV ਡਾਊਨਲੋਡ',
    tipStrong: 'Smart Story ਟਿੱਪ:',
    tipBody: 'ਹਰ ਭਾਗ ਬਣਦੇ ਹੀ ਸੇਵ ਹੋ ਜਾਂਦਾ ਹੈ। API ਲਿਮਿਟ ਆਉਣ ਤੇ ਵੀ ਆਡੀਓ ਸੇਵ ਰਹੇਗੀ ਅਤੇ Resume ਨਾਲ ਅੱਗੇ ਜੁੜ ਜਾਵੇਗੀ!',
    tabTts: 'ਬੋਲੋ (18 ਭਾਸ਼ਾ)',
    tabClone: 'ਵੌਇਸ ਕਲੋਨ',
    tabEditor: 'ਵੌਇਸ ਐਡਿਟ',
    noAudioLoaded: 'ਕੋਈ ਆਡੀਓ ਲੋਡ ਨਹੀਂ ਹੈ'
  },
  mr: {
    subtitle: 'काश्मीर ते कन्याकुमारी • १८ भाषा • Smart Resume',
    step1Voice: '१. भारतीय भाषा / बोली निवडा',
    voiceCloneBtn: 'व्हॉइस क्लोन',
    yourClones: 'तुमचे क्लोन केलेले आवाज:',
    step2Text: '२. मजकूर किंवा संपूर्ण कथा पेस्ट करा',
    sampleBtn: 'नमुना',
    placeholder: 'येथे कोणत्याही भारतीय भाषेत मजकूर किंवा मोठी YouTube कथा पेस्ट करा...',
    chars: 'अक्षरे',
    fastParts: 'भाग (Fast)',
    clearBtn: 'साफ करा',
    voiceType: 'आवाजाचा प्रकार (AI Voice)',
    male: 'पुरुष (Male)',
    female: 'स्त्री (Female)',
    dialectTouch: 'ऑटो देसी तडका (Dialect Touch)',
    dialectHint: 'कथेसाठी OFF ठेवा, देसी रील्ससाठी ON करा',
    pitch: 'जाडपणा (Pitch)',
    speed: 'वेग (Speed)',
    autoSaveNote: 'प्रत्येक तयार भाग आपोआप सेव्ह होत आहे',
    stopAndSave: 'थांबवा व सेव्ह ठेवा',
    savedPartsTitle: 'भाग सुरक्षित सेव्ह आहेत!',
    savedPartsSub: 'उर्वरित भाग येथून पुढे जोडा',
    resumeBtn: 'Resume',
    generatingBtn: 'आवाज तयार होत आहे...',
    buildFullStory: 'संपूर्ण कथा बनवा',
    partsWord: 'भाग',
    speakNow: 'आवाजात ऐका (Speak Now)',
    stopSpeak: 'थांबवा (Stop)',
    readyAudio: 'तयार ऑडिओ',
    secWord: 'सेकंद',
    replayBtn: 'पुन्हा ऐका',
    saveWavBtn: 'WAV सेव्ह',
    editVoiceBtn: 'एडिट करा',
    cloneTitle: 'AI व्हॉइस क्लोनिंग (१८ भारतीय भाषा)',
    cloneDesc: 'भाषा निवडा, माइकमध्ये ५ सेकंद बोला किंवा ऑडिओ अपलोड करून तुमचा आवाज क्लोन करा!',
    cloneStep1: '१. क्लोन आवाजाची भाषा निवडा:',
    cloneStep2: '२. माइकमध्ये ही ओळ बोला (५ सेकंद)',
    scanningVoice: 'तुमचा आवाज स्कॅन होत आहे...',
    recordMic: 'माइकने रेकॉर्ड करा',
    stopRec: 'रेकॉर्डिंग थांबवा',
    uploadAudio: 'ऑडिओ अपलोड',
    cloneStep3: '३. क्लोन आवाजाला नाव द्या:',
    clonePlaceholder: 'उदा. माझा मराठी आवाज',
    saveCloneBtn: 'क्लोन आवाज सेव्ह करा आणि वापरा',
    editorTitle: 'तुमचा आवाज एडिट आणि सुधारित करा',
    recordOwn: 'आवाज रेकॉर्ड करा',
    openAudioFile: 'ऑडिओ फाइल उघडा',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'मॅन्युअल व्हॉइस मिक्सर (EQ & Pitch)',
    bassBoost: 'बेस बूस्ट (Bass Boost)',
    hdClarity: 'स्पष्ट आवाज (HD Clarity)',
    studioEcho: 'स्टुडिओ इको (Echo)',
    compressorLabel: 'ऑटो लेव्हलर आणि कंप्रेसर',
    playEdited: 'एडिट केलेला आवाज ऐका',
    savingBtn: 'सेव्ह होत आहे...',
    downloadWav: 'WAV डाउनलोड',
    tipStrong: 'Smart Story टीप:',
    tipBody: 'प्रत्येक भाग तयार होताच आपोआप सेव्ह होतो. API मर्यादा आली तरी ऑडिओ सुरक्षित राहतो व Resume करता येतो!',
    tabTts: 'बोला (१८ भाषा)',
    tabClone: 'व्हॉइस क्लोन',
    tabEditor: 'व्हॉइस एडिटर',
    noAudioLoaded: 'कोणताही ऑडिओ लोड नाही'
  },
  gu: {
    subtitle: 'કાશ્મીરથી કન્યાકુમારી • ૧૮ ભાષાઓ • Smart Resume',
    step1Voice: '૧. ભારતીય ભાષા / બોલી પસંદ કરો',
    voiceCloneBtn: 'વોઇસ ક્લોન',
    yourClones: 'તમારા ક્લોન કરેલા અવાજો:',
    step2Text: '૨. ટેક્સ્ટ અથવા આખી વાર્તા પેસ્ટ કરો',
    sampleBtn: 'સેમ્પલ',
    placeholder: 'અહીં કોઈપણ ભારતીય ભાષામાં ટેક્સ્ટ અથવા લાંબી YouTube વાર્તા પેસ્ટ કરો...',
    chars: 'અક્ષરો',
    fastParts: 'ભાગ (Fast)',
    clearBtn: 'સાફ કરો',
    voiceType: 'અવાજનો પ્રકાર (AI Voice)',
    male: 'પુરુષ (Male)',
    female: 'મહિલા (Female)',
    dialectTouch: 'ઓટો દેશી તડકા (Dialect Touch)',
    dialectHint: 'વાર્તા માટે OFF રાખો, દેશી રીલ્સ માટે ON કરો',
    pitch: 'ભારેપણું (Pitch)',
    speed: 'ઝડપ (Speed)',
    autoSaveNote: 'દરેક તૈયાર ભાગ આપમેળે સેવ થઈ રહ્યો છે',
    stopAndSave: 'રોકો અને સેવ રાખો',
    savedPartsTitle: 'ભાગ સુરક્ષિત સેવ છે!',
    savedPartsSub: 'બાકીના ભાગ અહીંથી આગળ જોડો',
    resumeBtn: 'Resume',
    generatingBtn: 'અવાજ બની રહ્યો છે...',
    buildFullStory: 'આખી વાર્તા બનાવો',
    partsWord: 'ભાગ',
    speakNow: 'અવાજમાં સાંભળો (Speak Now)',
    stopSpeak: 'રોકો (Stop)',
    readyAudio: 'તૈયાર ઓડિયો',
    secWord: 'સેકન્ડ',
    replayBtn: 'ફરી સાંભળો',
    saveWavBtn: 'WAV સેવ',
    editVoiceBtn: 'એડિટ કરો',
    cloneTitle: 'AI વોઇસ ક્લોનિંગ (૧૮ ભારતીય ભાષાઓ)',
    cloneDesc: 'ભાષા પસંદ કરો, માઇકમાં ૫ સેકન્ડ બોલો અથવા ઓડિયો અપલોડ કરીને તમારો અવાજ ક્લોન કરો!',
    cloneStep1: '૧. ક્લોન અવાજની ભાષા પસંદ કરો:',
    cloneStep2: '૨. માઇકમાં આ લાઇન બોલો (૫ સેકન્ડ)',
    scanningVoice: 'તમારો અવાજ સ્કેન થઈ રહ્યો છે...',
    recordMic: 'માઇકથી રેકોર્ડ કરો',
    stopRec: 'રેકોર્ડિંગ રોકો',
    uploadAudio: 'ઓડિયો અપલોડ',
    cloneStep3: '૩. ક્લોન અવાજનું નામ આપો:',
    clonePlaceholder: 'દા.ત. મારો ગુજરાતી અવાજ',
    saveCloneBtn: 'ક્લોન અવાજ સેવ કરો અને વાપરો',
    editorTitle: 'તમારો અવાજ એડિટ અને બહેતર બનાવો',
    recordOwn: 'અવાજ રેકોર્ડ કરો',
    openAudioFile: 'ઓડિયો ફાઇલ ખોલો',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'મેન્યુઅલ વોઇસ મિક્સર (EQ & Pitch)',
    bassBoost: 'બેસ બૂસ્ટ (Bass Boost)',
    hdClarity: 'સ્પષ્ટ અવાજ (HD Clarity)',
    studioEcho: 'સ્ટુડિયો ઇકો (Echo)',
    compressorLabel: 'ઓટો લેવલર અને કમ્પ્રેસર',
    playEdited: 'એડિટ કરેલો અવાજ સાંભળો',
    savingBtn: 'સેવ થાય છે...',
    downloadWav: 'WAV ડાઉનલોડ',
    tipStrong: 'Smart Story ટિપ:',
    tipBody: 'દરેક ભાગ બનતાની સાથે જ સેવ થઈ જાય છે. API લિમિટ આવે તો પણ ઓડિયો ડાઉનલોડ અને Resume માટે તૈયાર રહેશે!',
    tabTts: 'બોલો (૧૮ ભાષા)',
    tabClone: 'વોઇસ ક્લોન',
    tabEditor: 'વોઇસ એડિટર',
    noAudioLoaded: 'કોઈ ઓડિયો લોડ નથી'
  },
  bn: {
    subtitle: 'কাশ্মীর থেকে কন্যাকুমারী • ১৮টি ভাষা • Smart Resume',
    step1Voice: '১. ভারতীয় ভাষা / উপভাষা বেছে নিন',
    voiceCloneBtn: 'ভয়েস ক্লোন',
    yourClones: 'আপনার ক্লোন করা ভয়েস:',
    step2Text: '২. টেক্সট বা পুরো গল্প পেস্ট করুন',
    sampleBtn: 'স্যাম্পল',
    placeholder: 'যেকোনো ভারতীয় ভাষায় টেক্সট বা বড় YouTube গল্প এখানে পেস্ট করুন...',
    chars: 'অক্ষর',
    fastParts: 'অংশ (Fast)',
    clearBtn: 'মুছুন',
    voiceType: 'কণ্ঠের ধরন (AI Voice)',
    male: 'পুরুষ (Male)',
    female: 'মহিলা (Female)',
    dialectTouch: 'অটো দেশি টাচ (Dialect Touch)',
    dialectHint: 'গল্পের জন্য OFF রাখুন, দেশি রিলসের জন্য ON করুন',
    pitch: 'গভীরতা (Pitch)',
    speed: 'গতি (Speed)',
    autoSaveNote: 'প্রতিটি অংশ অটো-সেভ হচ্ছে',
    stopAndSave: 'থামান ও সেভ রাখুন',
    savedPartsTitle: 'অংশগুলো নিরাপদে সেভ আছে!',
    savedPartsSub: 'বাকি অংশ এখান থেকে যুক্ত করুন',
    resumeBtn: 'Resume',
    generatingBtn: 'ভয়েস তৈরি হচ্ছে...',
    buildFullStory: 'পুরো গল্প তৈরি করুন',
    partsWord: 'অংশ',
    speakNow: 'ভয়েস শুনুন (Speak Now)',
    stopSpeak: 'থামান (Stop)',
    readyAudio: 'তৈরি অডিও',
    secWord: 'সেকেন্ড',
    replayBtn: 'আবার শুনুন',
    saveWavBtn: 'WAV সেভ',
    editVoiceBtn: 'এডিট করুন',
    cloneTitle: 'AI ভয়েস ক্লোনিং (১৮টি ভারতীয় ভাষা)',
    cloneDesc: 'ভাষা বেছে নিন, মাইকে ৫ সেকেন্ড বলুন বা অডিও আপলোড করে নিজের ভয়েস ক্লোন তৈরি করুন!',
    cloneStep1: '১. ক্লোন ভয়েসের ভাষা বেছে নিন:',
    cloneStep2: '২. মাইকে এই লাইনটি বলুন (৫ সেকেন্ড)',
    scanningVoice: 'আপনার ভয়েস স্ক্যান হচ্ছে...',
    recordMic: 'মাইকে রেকর্ড করুন',
    stopRec: 'রেকর্ডিং থামান',
    uploadAudio: 'অডিও আপলোড',
    cloneStep3: '৩. ক্লোন ভয়েসের নাম দিন:',
    clonePlaceholder: 'যেমন: আমার বাংলা ভয়েস',
    saveCloneBtn: 'ক্লোন ভয়েস সেভ ও ব্যবহার করুন',
    editorTitle: 'আপনার ভয়েস এডিট ও সুন্দর করুন',
    recordOwn: 'নিজের ভয়েস রেকর্ড করুন',
    openAudioFile: 'অডিও ফাইল খুলুন',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'ম্যানুয়াল ভয়েস মিক্সার (EQ & Pitch)',
    bassBoost: 'বেস বুস্ট (Bass Boost)',
    hdClarity: 'পরিষ্কার ভয়েস (HD Clarity)',
    studioEcho: 'স্টুডিও ইকো (Echo)',
    compressorLabel: 'অটো লেভেলার ও কম্প্রেসার',
    playEdited: 'এডিটেড ভয়েস শুনুন',
    savingBtn: 'সেভ হচ্ছে...',
    downloadWav: 'WAV ডাউনলোড',
    tipStrong: 'Smart Story টিপ:',
    tipBody: 'প্রতিটি অংশ তৈরি হতেই অটো-সেভ হয়। API লিমিট এলেও অডিও ডাউনলোড ও Resume করার জন্য প্রস্তুত থাকবে!',
    tabTts: 'বলুন (১৮ ভাষা)',
    tabClone: 'ভয়েস ক্লোন',
    tabEditor: 'ভয়েস এডিটর',
    noAudioLoaded: 'কোনো অডিও লোড নেই'
  },
  ta: {
    subtitle: 'காஷ்மீர் முதல் கன்னியாகுமரி வரை • 18 மொழிகள்',
    step1Voice: '1. இந்திய மொழி / வழக்கை தேர்ந்தெடுக்கவும்',
    voiceCloneBtn: 'வாய்ஸ் குளோன்',
    yourClones: 'உங்கள் குளோன் குரல்கள்:',
    step2Text: '2. உரை அல்லது முழு கதையை ஒட்டவும்',
    sampleBtn: 'மாதிரி',
    placeholder: 'எந்த இந்திய மொழியிலும் உரை அல்லது நீண்ட YouTube கதையை இங்கே ஒட்டவும்...',
    chars: 'எழுத்துகள்',
    fastParts: 'பகுதிகள் (Fast)',
    clearBtn: 'அழி',
    voiceType: 'குரல் வகை (AI Voice)',
    male: 'ஆண் (Male)',
    female: 'பெண் (Female)',
    dialectTouch: 'தேசி பேச்சு வழக்கு (Dialect Touch)',
    dialectHint: 'கதைக்கு OFF வைக்கவும், ரீல்ஸ்க்கு ON செய்யவும்',
    pitch: 'குரல் ஆழம் (Pitch)',
    speed: 'வேகம் (Speed)',
    autoSaveNote: 'ஒவ்வொரு பகுதியும் தானாக சேமிக்கப்படுகிறது',
    stopAndSave: 'நிறுத்தி சேமி',
    savedPartsTitle: 'பகுதிகள் பாதுகாப்பாக சேமிக்கப்பட்டன!',
    savedPartsSub: 'மீதமுள்ள பகுதிகளை இங்கிருந்து தொடரவும்',
    resumeBtn: 'Resume',
    generatingBtn: 'குரல் தயாராகிறது...',
    buildFullStory: 'முழு கதையை உருவாக்கு',
    partsWord: 'பகுதிகள்',
    speakNow: 'குரலில் கேளுங்கள் (Speak Now)',
    stopSpeak: 'நிறுத்து (Stop)',
    readyAudio: 'தயாரான ஆடியோ',
    secWord: 'விநாடி',
    replayBtn: 'மீண்டும் கேள்',
    saveWavBtn: 'WAV சேமி',
    editVoiceBtn: 'எடிட் செய்',
    cloneTitle: 'AI வாய்ஸ் குளோனிங் (18 இந்திய மொழிகள்)',
    cloneDesc: 'மொழியைத் தேர்ந்தெடுத்து, மைக்கில் 5 விநாடி பேசவும் அல்லது ஆடியோ பதிவேற்றி உங்கள் குரலை குளோன் செய்யவும்!',
    cloneStep1: '1. குளோன் குரலின் மொழியைத் தேர்ந்தெடுக்கவும்:',
    cloneStep2: '2. மைக்கில் இந்த வரியை பேசவும் (5 விநாடி)',
    scanningVoice: 'உங்கள் குரல் ஸ்கேன் செய்யப்படுகிறது...',
    recordMic: 'மைக்கில் பதிவு செய்',
    stopRec: 'பதிவை நிறுத்து',
    uploadAudio: 'ஆடியோ பதிவேற்று',
    cloneStep3: '3. குளோன் குரலுக்கு பெயரிடவும்:',
    clonePlaceholder: 'எ.கா: எனது தமிழ் குரல்',
    saveCloneBtn: 'குளோன் குரலை சேமித்து பயன்படுத்து',
    editorTitle: 'உங்கள் குரலை எடிட் & மேம்படுத்தவும்',
    recordOwn: 'குரலை பதிவு செய்',
    openAudioFile: 'ஆடியோ கோப்பை திற',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'குரல் மிக்சர் (EQ & Pitch)',
    bassBoost: 'பேஸ் பூஸ்ட் (Bass Boost)',
    hdClarity: 'தெளிவான குரல் (HD Clarity)',
    studioEcho: 'ஸ்டுடியோ எதிரொலி (Echo)',
    compressorLabel: 'ஆட்டோ லெவலர் & கம்ப்ரசர்',
    playEdited: 'எடிட் செய்த குரலை கேள்',
    savingBtn: 'சேமிக்கிறது...',
    downloadWav: 'WAV பதிவிறக்கு',
    tipStrong: 'Smart Story குறிப்பு:',
    tipBody: 'ஒவ்வொரு பகுதியும் உடனே சேமிக்கப்படும். API வரம்பு வந்தாலும் ஆடியோ பதிவிறக்க & Resume செய்ய தயாராக இருக்கும்!',
    tabTts: 'பேசு (18 மொழி)',
    tabClone: 'வாய்ஸ் குளோன்',
    tabEditor: 'வாய்ஸ் எடிட்டர்',
    noAudioLoaded: 'ஆடியோ எதுவும் இல்லை'
  },
  te: {
    subtitle: 'కాశ్మీర్ నుండి కన్యాకుమారి • 18 భాషలు • Smart Resume',
    step1Voice: '1. భారతీయ భాష / యాసను ఎంచుకోండి',
    voiceCloneBtn: 'వాయిస్ క్లోన్',
    yourClones: 'మీ క్లోన్ చేసిన గొంతులు:',
    step2Text: '2. టెక్స్ట్ లేదా పూర్తి కథను పేస్ట్ చేయండి',
    sampleBtn: 'శాంపిల్',
    placeholder: 'ఏదైనా భారతీయ భాషలో టెక్స్ట్ లేదా పెద్ద YouTube కథను ఇక్కడ పేస్ట్ చేయండి...',
    chars: 'అక్షరాలు',
    fastParts: 'భాగాలు (Fast)',
    clearBtn: 'క్లియర్',
    voiceType: 'వాయిస్ రకం (AI Voice)',
    male: 'పురుషుడు (Male)',
    female: 'మహిళ (Female)',
    dialectTouch: 'ఆటో దేశీ యాస (Dialect Touch)',
    dialectHint: 'కథల కోసం OFF ఉంచండి, దేశీ రీల్స్ కోసం ON చేయండి',
    pitch: 'గాంభీర్యం (Pitch)',
    speed: 'వేగం (Speed)',
    autoSaveNote: 'ప్రతి భాగం ఆటోమేటిక్‌గా సేవ్ అవుతోంది',
    stopAndSave: 'ఆపి సేవ్ ఉంచు',
    savedPartsTitle: 'భాగాలు సురక్షితంగా సేవ్ అయ్యాయి!',
    savedPartsSub: 'మిగిలిన భాగాలను ఇక్కడి నుండి కొనసాగించండి',
    resumeBtn: 'Resume',
    generatingBtn: 'వాయిస్ తయారవుతోంది...',
    buildFullStory: 'పూర్తి కథను రూపొందించు',
    partsWord: 'భాగాలు',
    speakNow: 'వాయిస్ వినండి (Speak Now)',
    stopSpeak: 'ఆపండి (Stop)',
    readyAudio: 'సిద్ధమైన ఆడియో',
    secWord: 'సెకన్లు',
    replayBtn: 'మళ్ళీ విను',
    saveWavBtn: 'WAV సేవ్',
    editVoiceBtn: 'ఎడిట్ చేయి',
    cloneTitle: 'AI వాయిస్ క్లోనింగ్ (18 భారతీయ భాషలు)',
    cloneDesc: 'భాషను ఎంచుకుని, మైక్‌లో 5 సెకన్లు మాట్లాడండి లేదా ఆడియో అప్‌లోడ్ చేసి మీ వాయిస్ క్లోన్ చేసుకోండి!',
    cloneStep1: '1. క్లోన్ వాయిస్ భాషను ఎంచుకోండి:',
    cloneStep2: '2. మైక్‌లో ఈ వాక్యం చెప్పండి (5 సెకన్లు)',
    scanningVoice: 'మీ గొంతు స్కాన్ అవుతోంది...',
    recordMic: 'మైక్‌తో రికార్డ్ చేయి',
    stopRec: 'రికార్డింగ్ ఆపు',
    uploadAudio: 'ఆడియో అప్‌లోడ్',
    cloneStep3: '3. క్లోన్ వాయిస్‌కు పేరు పెట్టండి:',
    clonePlaceholder: 'ఉదా: నా తెలుగు వాయిస్',
    saveCloneBtn: 'క్లోన్ వాయిస్ సేవ్ చేసి వాడండి',
    editorTitle: 'మీ వాయిస్ ఎడిట్ & మెరుగుపరచండి',
    recordOwn: 'మీ వాయిస్ రికార్డ్ చేయండి',
    openAudioFile: 'ఆడియో ఫైల్ తెరువు',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'మాన్యువల్ వాయిస్ మిక్సర్ (EQ & Pitch)',
    bassBoost: 'బేస్ బూస్ట్ (Bass Boost)',
    hdClarity: 'స్పష్టమైన వాయిస్ (HD Clarity)',
    studioEcho: 'స్టూడియో ఎకో (Echo)',
    compressorLabel: 'ఆటో లెవలర్ & కంప్రెసర్',
    playEdited: 'ఎడిట్ చేసిన వాయిస్ వినండి',
    savingBtn: 'సేవ్ అవుతోంది...',
    downloadWav: 'WAV డౌన్‌లోడ్',
    tipStrong: 'Smart Story టిప్:',
    tipBody: 'ప్రతి భాగం వెంటనే సేవ్ అవుతుంది. API లిమిట్ వచ్చినా ఆడియో డౌన్‌లోడ్ & Resume చేయడానికి సిద్ధంగా ఉంటుంది!',
    tabTts: 'మాట్లాడు (18)',
    tabClone: 'వాయిస్ క్లోన్',
    tabEditor: 'వాయిస్ ఎడిటర్',
    noAudioLoaded: 'ఆడియో లోడ్ కాలేదు'
  },
  kn: {
    subtitle: 'ಕಾಶ್ಮೀರದಿಂದ ಕನ್ಯಾಕುಮಾರಿ • 18 ಭಾಷೆಗಳು • Smart Resume',
    step1Voice: '1. ಭಾರತೀಯ ಭಾಷೆ / ಶೈಲಿ ಆಯ್ಕೆಮಾಡಿ',
    voiceCloneBtn: 'ವಾಯ್ಸ್ ಕ್ಲೋನ್',
    yourClones: 'ನಿಮ್ಮ ಕ್ಲೋನ್ ಮಾಡಿದ ಧ್ವನಿಗಳು:',
    step2Text: '2. ಪಠ್ಯ ಅಥವಾ ಪೂರ್ಣ ಕಥೆ ಪೇಸ್ಟ್ ಮಾಡಿ',
    sampleBtn: 'ಮಾದರಿ',
    placeholder: 'ಯಾವುದೇ ಭಾರತೀಯ ಭಾಷೆಯಲ್ಲಿ ಪಠ್ಯ ಅಥವಾ ದೊಡ್ಡ YouTube ಕಥೆಯನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ...',
    chars: 'ಅಕ್ಷರಗಳು',
    fastParts: 'ಭಾಗಗಳು (Fast)',
    clearBtn: 'ಅಳಿಸಿ',
    voiceType: 'ಧ್ವನಿಯ ಪ್ರಕಾರ (AI Voice)',
    male: 'ಪುರುಷ (Male)',
    female: 'ಮಹಿಳೆ (Female)',
    dialectTouch: 'ಆಟೋ ದೇಸಿ ಶೈಲಿ (Dialect Touch)',
    dialectHint: 'ಕಥೆಗಳಿಗೆ OFF ಇರಲಿ, ದೇಸಿ ರೀಲ್ಸ್‌ಗೆ ON ಮಾಡಿ',
    pitch: 'ಧ್ವನಿ ಆಳ (Pitch)',
    speed: 'ವೇಗ (Speed)',
    autoSaveNote: 'ಪ್ರತಿ ಭಾಗವೂ ತಾನಾಗಿಯೇ ಸೇವ್ ಆಗುತ್ತಿದೆ',
    stopAndSave: 'ನಿಲ್ಲಿಸಿ & ಸೇವ್ ಇಡಿ',
    savedPartsTitle: 'ಭಾಗಗಳು ಸುರಕ್ಷಿತವಾಗಿ ಸೇವ್ ಆಗಿವೆ!',
    savedPartsSub: 'ಉಳಿದ ಭಾಗಗಳನ್ನು ಇಲ್ಲಿಂದ ಮುಂದುವರಿಸಿ',
    resumeBtn: 'Resume',
    generatingBtn: 'ಧ್ವನಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',
    buildFullStory: 'ಪೂರ್ಣ ಕಥೆ ರಚಿಸಿ',
    partsWord: 'ಭಾಗಗಳು',
    speakNow: 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ (Speak Now)',
    stopSpeak: 'ನಿಲ್ಲಿಸಿ (Stop)',
    readyAudio: 'ಸಿದ್ಧ ಆಡಿಯೋ',
    secWord: 'ಸೆಕೆಂಡ್',
    replayBtn: 'ಮತ್ತೆ ಕೇಳಿ',
    saveWavBtn: 'WAV ಸೇವ್',
    editVoiceBtn: 'ಎಡಿಟ್ ಮಾಡಿ',
    cloneTitle: 'AI ವಾಯ್ಸ್ ಕ್ಲೋನಿಂಗ್ (18 ಭಾರತೀಯ ಭಾಷೆಗಳು)',
    cloneDesc: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ, ಮೈಕ್‌ನಲ್ಲಿ 5 ಸೆಕೆಂಡ್ ಮಾತನಾಡಿ ಅಥವಾ ಆಡಿಯೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ನಿಮ್ಮ ಧ್ವನಿ ಕ್ಲೋನ್ ಮಾಡಿ!',
    cloneStep1: '1. ಕ್ಲೋನ್ ಧ್ವನಿಯ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ:',
    cloneStep2: '2. ಮೈಕ್‌ನಲ್ಲಿ ಈ ಸಾಲು ಹೇಳಿ (5 ಸೆಕೆಂಡ್)',
    scanningVoice: 'ನಿಮ್ಮ ಧ್ವನಿ ಸ್ಕ್ಯಾನ್ ಆಗುತ್ತಿದೆ...',
    recordMic: 'ಮೈಕ್‌ನಲ್ಲಿ ರೆಕಾರ್ಡ್ ಮಾಡಿ',
    stopRec: 'ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ',
    uploadAudio: 'ಆಡಿಯೋ ಅಪ್‌ಲೋಡ್',
    cloneStep3: '3. ಕ್ಲೋನ್ ಧ್ವನಿಗೆ ಹೆಸರಿಡಿ:',
    clonePlaceholder: 'ಉದಾ: ನನ್ನ ಕನ್ನಡ ಧ್ವನಿ',
    saveCloneBtn: 'ಕ್ಲೋನ್ ಧ್ವನಿ ಸೇವ್ ಮಾಡಿ ಬಳಸಿ',
    editorTitle: 'ನಿಮ್ಮ ಧ್ವನಿ ಎಡಿಟ್ ಮತ್ತು ಉತ್ತಮಗೊಳಿಸಿ',
    recordOwn: 'ನಿಮ್ಮ ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಮಾಡಿ',
    openAudioFile: 'ಆಡಿಯೋ ಫೈಲ್ ತೆರೆಯಿರಿ',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'ಮ್ಯಾನ್ಯುವಲ್ ವಾಯ್ಸ್ ಮಿಕ್ಸರ್ (EQ & Pitch)',
    bassBoost: 'ಬೇಸ್ ಬೂಸ್ಟ್ (Bass Boost)',
    hdClarity: 'ಸ್ಪಷ್ಟ ಧ್ವನಿ (HD Clarity)',
    studioEcho: 'ಸ್ಟುಡಿಯೋ ಎಕೋ (Echo)',
    compressorLabel: 'ಆಟೋ ಲೆವೆಲರ್ & ಕಂಪ್ರೆಸರ್',
    playEdited: 'ಎಡಿಟ್ ಮಾಡಿದ ಧ್ವನಿ ಕೇಳಿ',
    savingBtn: 'ಸೇವ್ ಆಗುತ್ತಿದೆ...',
    downloadWav: 'WAV ಡೌನ್‌ಲೋಡ್',
    tipStrong: 'Smart Story ಟಿಪ್:',
    tipBody: 'ಪ್ರತಿ ಭಾಗ ಸಿದ್ಧವಾದ ತಕ್ಷಣ ಸೇವ್ ಆಗುತ್ತದೆ. API ಮಿತಿ ಬಂದರೂ ಆಡಿಯೋ ಡೌನ್‌ಲೋಡ್ ಮತ್ತು Resume ಮಾಡಲು ಸಿದ್ಧವಿರುತ್ತದೆ!',
    tabTts: 'ಮಾತನಾಡು (18)',
    tabClone: 'ವಾಯ್ಸ್ ಕ್ಲೋನ್',
    tabEditor: 'ವಾಯ್ಸ್ ಎಡಿಟರ್',
    noAudioLoaded: 'ಯಾವುದೇ ಆಡಿಯೋ ಲೋಡ್ ಆಗಿಲ್ಲ'
  },
  ml: {
    subtitle: 'കാശ്മീർ മുതൽ കന്യാകുമാരി • 18 ഭാഷകൾ',
    step1Voice: '1. ഇന്ത്യൻ ഭാഷ / ശൈലി തിരഞ്ഞെടുക്കുക',
    voiceCloneBtn: 'വോയ്സ് ക്ലോൺ',
    yourClones: 'നിങ്ങളുടെ ക്ലോൺ ചെയ്ത ശബ്ദങ്ങൾ:',
    step2Text: '2. ടെക്സ്റ്റ് അല്ലെങ്കിൽ കഥ പേസ്റ്റ് ചെയ്യുക',
    sampleBtn: 'സാമ്പിൾ',
    placeholder: 'ഏത് ഇന്ത്യൻ ഭാഷയിലുമുള്ള ടെക്സ്റ്റ് അല്ലെങ്കിൽ വലിയ YouTube കഥ ഇവിടെ പേസ്റ്റ് ചെയ്യുക...',
    chars: 'അക്ഷരങ്ങൾ',
    fastParts: 'ഭാഗങ്ങൾ (Fast)',
    clearBtn: 'മായ്ക്കുക',
    voiceType: 'ശബ്ദ വിഭാഗം (AI Voice)',
    male: 'പുരുഷൻ (Male)',
    female: 'സ്ത്രീ (Female)',
    dialectTouch: 'ഓട്ടോ നാടൻ ശൈലി (Dialect Touch)',
    dialectHint: 'കഥകൾക്ക് OFF ആക്കുക, റീൽസിന് ON ചെയ്യുക',
    pitch: 'ശബ്ദ ഗാംഭീര്യം (Pitch)',
    speed: 'വേഗത (Speed)',
    autoSaveNote: 'ഓരോ ഭാഗവും തനിയെ സേവ് ആകുന്നുണ്ട്',
    stopAndSave: 'നിർത്തി സേവ് ചെയ്യുക',
    savedPartsTitle: 'ഭാഗങ്ങൾ സുരക്ഷിതമായി സേവ് ചെയ്തു!',
    savedPartsSub: 'ബാക്കി ഭാഗങ്ങൾ ഇവിടെ നിന്ന് തുടരുക',
    resumeBtn: 'Resume',
    generatingBtn: 'ശബ്ദം തയ്യാറാകുന്നു...',
    buildFullStory: 'മുഴുവൻ കഥയും നിർമ്മിക്കുക',
    partsWord: 'ഭാഗങ്ങൾ',
    speakNow: 'ശബ്ദത്തിൽ കേൾക്കുക (Speak Now)',
    stopSpeak: 'നിർത്തുക (Stop)',
    readyAudio: 'തയ്യാറായ ഓഡിയോ',
    secWord: 'സെക്കൻഡ്',
    replayBtn: 'വീണ്ടും കേൾക്കുക',
    saveWavBtn: 'WAV സേവ്',
    editVoiceBtn: 'എഡിറ്റ് ചെയ്യുക',
    cloneTitle: 'AI വോയ്സ് ക്ലോണിംഗ് (18 ഇന്ത്യൻ ഭാഷകൾ)',
    cloneDesc: 'ഭാഷ തിരഞ്ഞെടുത്ത് മൈക്കിൽ 5 സെക്കൻഡ് സംസാരിക്കുക അല്ലെങ്കിൽ ഓഡിയോ അപ്‌ലോഡ് ചെയ്ത് ശബ്ദം ക്ലോൺ ചെയ്യുക!',
    cloneStep1: '1. ക്ലോൺ ശബ്ദത്തിന്റെ ഭാഷ തിരഞ്ഞെടുക്കുക:',
    cloneStep2: '2. മൈക്കിൽ ഈ വരി പറയുക (5 സെക്കൻഡ്)',
    scanningVoice: 'നിങ്ങളുടെ ശബ്ദം സ്കാൻ ചെയ്യുന്നു...',
    recordMic: 'മൈക്കിൽ റെക്കോർഡ് ചെയ്യുക',
    stopRec: 'റെക്കോർഡിംഗ് നിർത്തുക',
    uploadAudio: 'ഓഡിയോ അപ്‌ലോഡ്',
    cloneStep3: '3. ക്ലോൺ ശബ്ദത്തിന് പേര് നൽകുക:',
    clonePlaceholder: 'ഉദാ: എന്റെ മലയാളം ശബ്ദം',
    saveCloneBtn: 'ക്ലോൺ ശബ്ദം സേവ് ചെയ്ത് ഉപയോഗിക്കുക',
    editorTitle: 'ശബ്ദം എഡിറ്റ് ചെയ്ത് മികച്ചതാക്കുക',
    recordOwn: 'സ്വന്തം ശബ്ദം റെക്കോർഡ് ചെയ്യുക',
    openAudioFile: 'ഓഡിയോ ഫയൽ തുറക്കുക',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'മാനുവൽ വോയ്സ് മിക്സർ (EQ & Pitch)',
    bassBoost: 'ബേസ് ബൂസ്റ്റ് (Bass Boost)',
    hdClarity: 'വ്യക്തമായ ശബ്ദം (HD Clarity)',
    studioEcho: 'സ്റ്റുഡിയോ എക്കോ (Echo)',
    compressorLabel: 'ഓട്ടോ ലെവലർ & കംപ്രസർ',
    playEdited: 'എഡിറ്റ് ചെയ്ത ശബ്ദം കേൾക്കുക',
    savingBtn: 'സേവ് ചെയ്യുന്നു...',
    downloadWav: 'WAV ഡൗൺലോഡ്',
    tipStrong: 'Smart Story ടിപ്പ്:',
    tipBody: 'ഓരോ ഭാഗവും ഉടൻ സേവ് ആകും. API പരിധി വന്നാലും ഓഡിയോ ഡൗൺലോഡ് & Resume ചെയ്യാൻ തയ്യാറായിരിക്കും!',
    tabTts: 'പറയൂ (18 ഭാഷ)',
    tabClone: 'വോയ്സ് ക്ലോൺ',
    tabEditor: 'വോയ്സ് എഡിറ്റർ',
    noAudioLoaded: 'ഓഡിയോ ലോഡ് ചെയ്തിട്ടില്ല'
  },
  or: {
    subtitle: 'କାଶ୍ମୀରରୁ କନ୍ୟାକୁମାରୀ • ୧୮ ଭାଷା • Smart Resume',
    step1Voice: '୧. ଭାରତୀୟ ଭାଷା / ଶୈଳୀ ବାଛନ୍ତୁ',
    voiceCloneBtn: 'ଭଏସ୍ କ୍ଲୋନ୍',
    yourClones: 'ଆପଣଙ୍କ କ୍ଲୋନ୍ ହୋଇଥିବା ସ୍ୱର:',
    step2Text: '୨. ଟେକ୍ସଟ୍ କିମ୍ବା ପୂରା କାହାଣୀ ପେଷ୍ଟ କରନ୍ତୁ',
    sampleBtn: 'ସାମ୍ପଲ୍',
    placeholder: 'ଯେକୌଣସି ଭାରତୀୟ ଭାଷାରେ ଟେକ୍ସଟ୍ କିମ୍ବା ଲମ୍ବା YouTube କାହାଣୀ ଏଠାରେ ପେଷ୍ଟ କରନ୍ତୁ...',
    chars: 'ଅକ୍ଷର',
    fastParts: 'ଭାଗ (Fast)',
    clearBtn: 'ସଫା କରନ୍ତୁ',
    voiceType: 'ସ୍ୱର ପ୍ରକାର (AI Voice)',
    male: 'ପୁରୁଷ (Male)',
    female: 'ମହିଳା (Female)',
    dialectTouch: 'ଅଟୋ ଦେଶୀ ଶୈଳୀ (Dialect Touch)',
    dialectHint: 'କାହାଣୀ ପାଇଁ OFF ରଖନ୍ତୁ, ଦେଶୀ ରିଲ୍ସ ପାଇଁ ON କରନ୍ତୁ',
    pitch: 'ଗଭୀରତା (Pitch)',
    speed: 'ଗତି (Speed)',
    autoSaveNote: 'ପ୍ରତିଟି ଭାଗ ଆପେ ଆପେ ସେଭ୍ ହେଉଛି',
    stopAndSave: 'ରୋକନ୍ତୁ ଓ ସେଭ୍ ରଖନ୍ତୁ',
    savedPartsTitle: 'ଭାଗଗୁଡ଼ିକ ସୁରକ୍ଷିତ ସେଭ୍ ହୋଇଛି!',
    savedPartsSub: 'ବାକି ଭାଗ ଏଠାରୁ ଆଗକୁ ଯୋଡ଼ନ୍ତୁ',
    resumeBtn: 'Resume',
    generatingBtn: 'ସ୍ୱର ତିଆରି ହେଉଛି...',
    buildFullStory: 'ପୂରା କାହାଣୀ ତିଆରି କରନ୍ତୁ',
    partsWord: 'ଭାଗ',
    speakNow: 'ସ୍ୱରରେ ଶୁଣନ୍ତୁ (Speak Now)',
    stopSpeak: 'ରୋକନ୍ତୁ (Stop)',
    readyAudio: 'ପ୍ରସ୍ତୁତ ଅଡିଓ',
    secWord: 'ସେକେଣ୍ଡ',
    replayBtn: 'ପୁଣି ଶୁଣନ୍ତୁ',
    saveWavBtn: 'WAV ସେଭ୍',
    editVoiceBtn: 'ଏଡିଟ୍ କରନ୍ତୁ',
    cloneTitle: 'AI ଭଏସ୍ କ୍ଲୋନିଂ (୧୮ ଭାରତୀୟ ଭାଷା)',
    cloneDesc: 'ଭାଷା ବାଛନ୍ତୁ, ମାଇକ୍‌ରେ ୫ ସେକେଣ୍ଡ କୁହନ୍ତୁ କିମ୍ବା ଅଡିଓ ଅପଲୋଡ୍ କରି ନିଜ ସ୍ୱର କ୍ଲୋନ୍ କରନ୍ତୁ!',
    cloneStep1: '୧. କ୍ଲୋନ୍ ସ୍ୱରର ଭାଷା ବାଛନ୍ତୁ:',
    cloneStep2: '୨. ମାଇକ୍‌ରେ ଏହି ଧାଡ଼ି କୁହନ୍ତୁ (୫ ସେକେଣ୍ଡ)',
    scanningVoice: 'ଆପଣଙ୍କ ସ୍ୱର ସ୍କାନ୍ ହେଉଛି...',
    recordMic: 'ମାଇକ୍‌ରେ ରେକର୍ଡ କରନ୍ତୁ',
    stopRec: 'ରେକର୍ଡିଂ ରୋକନ୍ତୁ',
    uploadAudio: 'ଅଡିଓ ଅପଲୋଡ୍',
    cloneStep3: '୩. କ୍ଲୋନ୍ ସ୍ୱରର ନାମ ଦିଅନ୍ତୁ:',
    clonePlaceholder: 'ଯଥା: ମୋ ଓଡ଼ିଆ ସ୍ୱର',
    saveCloneBtn: 'କ୍ଲୋନ୍ ସ୍ୱର ସେଭ୍ ଓ ବ୍ୟବହାର କରନ୍ତୁ',
    editorTitle: 'ନିଜ ସ୍ୱର ଏଡିଟ୍ ଓ ଉନ୍ନତ କରନ୍ତୁ',
    recordOwn: 'ନିଜ ସ୍ୱର ରେକର୍ଡ କରନ୍ତୁ',
    openAudioFile: 'ଅଡିଓ ଫାଇଲ୍ ଖୋଲନ୍ତୁ',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'ମାନୁଆଲ୍ ଭଏସ୍ ମିକ୍ସର୍ (EQ & Pitch)',
    bassBoost: 'ବେସ୍ ବୁଷ୍ଟ (Bass Boost)',
    hdClarity: 'ସଫା ସ୍ୱର (HD Clarity)',
    studioEcho: 'ଷ୍ଟୁଡିଓ ଇକୋ (Echo)',
    compressorLabel: 'ଅଟୋ ଲେଭଲର୍ ଓ କମ୍ପ୍ରେସର୍',
    playEdited: 'ଏଡିଟ୍ ହୋଇଥିବା ସ୍ୱର ଶୁଣନ୍ତୁ',
    savingBtn: 'ସେଭ୍ ହେଉଛି...',
    downloadWav: 'WAV ଡାଉନଲୋଡ୍',
    tipStrong: 'Smart Story ଟିପ୍:',
    tipBody: 'ପ୍ରତିଟି ଭାଗ ତିଆରି ହେବା ମାତ୍ରେ ସେଭ୍ ହୋଇଯାଏ। API ଲିମିଟ୍ ଆସିଲେ ବି ଅଡିଓ ଡାଉନଲୋଡ୍ ଓ Resume ପାଇଁ ପ୍ରସ୍ତୁତ ରହିବ!',
    tabTts: 'କୁହନ୍ତୁ (୧୮ ଭାଷା)',
    tabClone: 'ଭଏସ୍ କ୍ଲୋନ୍',
    tabEditor: 'ଭଏସ୍ ଏଡିଟର୍',
    noAudioLoaded: 'କୌଣସି ଅଡିଓ ଲୋଡ୍ ନାହିଁ'
  },
  ur: {
    subtitle: 'کشمیر سے کنیا کماری • 18 زبانیں • Smart Resume',
    step1Voice: '1. ہندوستانی زبان / لہجہ منتخب کریں',
    voiceCloneBtn: 'وائس کلون',
    yourClones: 'آپ کی کلون شدہ آوازیں:',
    step2Text: '2. تحریر یا مکمل کہانی پیسٹ کریں',
    sampleBtn: 'نمونہ',
    placeholder: 'یہاں کسی بھی ہندوستانی زبان میں تحریر یا طویل YouTube کہانی پیسٹ کریں...',
    chars: 'حروف',
    fastParts: 'حصے (Fast)',
    clearBtn: 'صاف کریں',
    voiceType: 'آواز کی قسم (AI Voice)',
    male: 'مرد (Male)',
    female: 'خاتون (Female)',
    dialectTouch: 'آٹو دیسی تڑکا (Dialect Touch)',
    dialectHint: 'داستان گوئی کے لیے OFF رکھیں، دیسی ریلز کے لیے ON کریں',
    pitch: 'بھاری پن (Pitch)',
    speed: 'رفتار (Speed)',
    autoSaveNote: 'ہر تیار حصہ خودکار محفوظ ہو رہا ہے',
    stopAndSave: 'روکیں اور محفوظ رکھیں',
    savedPartsTitle: 'حصے محفوظ ہو چکے ہیں!',
    savedPartsSub: 'باقی حصے یہاں سے آگے جوڑیں',
    resumeBtn: 'Resume',
    generatingBtn: 'آواز بن رہی ہے...',
    buildFullStory: 'مکمل کہانی بنائیں',
    partsWord: 'حصے',
    speakNow: 'آواز میں سنیں (Speak Now)',
    stopSpeak: 'روکیں (Stop)',
    readyAudio: 'تیار آڈیو',
    secWord: 'سیکنڈ',
    replayBtn: 'دوبارہ سنیں',
    saveWavBtn: 'WAV محفوظ',
    editVoiceBtn: 'ایڈٹ کریں',
    cloneTitle: 'AI وائس کلوننگ (18 ہندوستانی زبانیں)',
    cloneDesc: 'زبان منتخب کریں، مائیک میں 5 سیکنڈ بولیں یا آڈیو اپلوڈ کر کے اپنی آواز کلون کریں!',
    cloneStep1: '1. کلون آواز کی زبان منتخب کریں:',
    cloneStep2: '2. مائیک میں یہ جملہ بولیں (5 سیکنڈ)',
    scanningVoice: 'آپ کی آواز اسکین ہو رہی ہے...',
    recordMic: 'مائیک سے ریکارڈ کریں',
    stopRec: 'ریکارڈنگ روکیں',
    uploadAudio: 'آڈیو اپلوڈ',
    cloneStep3: '3. کلون آواز کا نام رکھیں:',
    clonePlaceholder: 'مثال: میری داستان گوئی آواز',
    saveCloneBtn: 'کلون آواز محفوظ اور استعمال کریں',
    editorTitle: 'اپنی آواز ایڈٹ اور بہتر بنائیں',
    recordOwn: 'اپنی آواز ریکارڈ کریں',
    openAudioFile: 'آڈیو فائل کھولیں',
    presetsLabel: '1-Tap Studio Voice Presets',
    manualMixer: 'مینوئل وائس مکسر (EQ & Pitch)',
    bassBoost: 'آواز میں گہرائی (Bass Boost)',
    hdClarity: 'صاف اور شفاف آواز (HD Clarity)',
    studioEcho: 'اسٹوڈیو گونج (Echo)',
    compressorLabel: 'آٹو لیولر اور کمپریسر',
    playEdited: 'ایڈٹ شدہ آواز سنیں',
    savingBtn: 'محفوظ ہو رہا...',
    downloadWav: 'WAV ڈاؤن لوڈ',
    tipStrong: 'Smart Story ٹپ:',
    tipBody: 'ہر حصہ بنتے ہی محفوظ ہو جاتا ہے۔ API لمٹ آنے پر بھی آڈیو ڈاؤن لوڈ اور Resume کے لیے تیار ملے گی!',
    tabTts: 'بولیں (18 زبان)',
    tabClone: 'وائس کلون',
    tabEditor: 'وائس ایڈیٹر',
    noAudioLoaded: 'کوئی آڈیو لوڈ نہیں ہے'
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
    .replace(/([।!?.؟])\s+/g, '$1\n')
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

async function fetchGeminiNeuralTTS(promptText, voiceName = 'Charon', onCooldown) {
  const retryDelays = [21000, 25000];
  let lastProdErr = null;

  for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
    try {
      const prodRes = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ promptText, voiceName })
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
          'Daily Free API Quota (15 req/day) reached! Add another key or tap Resume tomorrow / after Billing.'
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
      if (err.message && err.message.includes('Quota')) {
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

const REGION_FILTERS = [
  { id: 'all', label: '🇮🇳 All India (18)' },
  { id: 'north
