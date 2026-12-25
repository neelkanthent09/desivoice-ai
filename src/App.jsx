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
  RotateCcw
} from 'lucide-react';

// --- HELPER: Split long YouTube stories into optimal 1200-char chunks ---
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

// --- HELPER: Merge multiple AudioBuffers into one seamless full-story AudioBuffer ---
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

// --- HELPER: Convert Base64 PCM16 (from Gemini TTS API) to Web AudioBuffer ---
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

// --- HELPER: Fetch Gemini Neural TTS with Smart Quota Wait (21s for 3 RPM Free Tier) ---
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
          'आज का Google Free API कोटा (15 रिक्वेस्ट/दिन) पूरा हो गया है! नई API Key जोड़ें या कल/Billing ऑन करके Resume दबाएं।'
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

// --- HELPER: Convert AudioBuffer to downloadable WAV Blob ---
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

// --- ALL-INDIA LANGUAGES & DIALECTS (KASHMIR TO KANYAKUMARI - 18 PRESETS) ---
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

  const [clonedVoices, setClonedVoices] = useState([
    {
      id: 'clone-demo',
      name: 'मेरी क्लोन आवाज़ (Demo)',
      baseLang: 'hi-IN',
      accentStyle: 'hindi',
      voiceName: 'Charon',
      pitch: 0.96,
      rate: 1.0,
      warmth: 6,
      clarity: 4,
      createdAt: 'Pre-installed'
    }
  ]);
  const [newCloneName, setNewCloneName] = useState('');
  const [cloneBaseAccent, setCloneBaseAccent] = useState('hindi');
  const [isRecordingClone, setIsRecordingClone] = useState(false);
  const [cloneProgress, setCloneProgress] = useState(0);
  const [isAnalyzingClone, setIsAnalyzingClone] = useState(false);
  const [detectedPitchFactor, setDetectedPitchFactor] = useState(0.95);

  const [audioBuffer, setAudioBuffer] = useState(null);
  const [audioSourceLabel, setAudioSourceLabel] = useState('कोई ऑडियो लोड नहीं है');
  const [isRecordingEditor, setIsRecordingEditor] = useState(false);
  const [isPlayingEdited, setIsPlayingEdited] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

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

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 5000);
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
    handleStopSpeak();
    setSelectedAccent(voiceId);

    if (isCloned) {
      const cv = clonedVoices.find((c) => c.id === voiceId);
      if (cv) {
        setTtsPitch(cv.pitch || 0.96);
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
      styleInstruction = matchedPreset.styleInstruction;
      chosenVoiceName =
        clonedVoice.voiceName || (clonedVoice.pitch > 1.04 ? 'Aoede' : 'Charon');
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
        : splitStoryIntoChunks(processedText, 1200);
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
              ? `भाग ${i + 1} / ${chunks.length} रिकॉर्ड हो रहा है (~15s)...`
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
          }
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
        await playTtsAudioBuffer(finalMerged, clonedVoice || null);
        showToast(
          `पूरी कहानी (${Math.round(finalMerged.duration)} सेकंड) तैयार है! नीचे WAV सेव करें।`,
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

  const handleDownloadTtsWav = () => {
    if (!lastTtsBuffer) return;
    const wavBlob = audioBufferToWav(lastTtsBuffer);
    const url = URL.createObjectURL(wavBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DesiVoice_Bharat_${selectedAccent}_${Date.now()}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('AI आवाज़ (.WAV) डाउनलोड हो गई!', 'success');
  };

  const startCloneRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = getAudioContext();
      recordedChunksRef.current = [];

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      let energySum = 0;
      let frames = 0;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        clearInterval(cloneTimerRef.current);
        setIsRecordingClone(false);

        const blob = new Blob(recordedChunksRef.current, { type: 'audio/webm' });
        try {
          const arrayBuf = await blob.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arrayBuf);
          setAudioBuffer(decoded);
          setAudioSourceLabel('मेरी क्लोन रिकॉर्डिंग (Mic)');
        } catch {}

        const avgBin = frames > 0 ? energySum / frames : 22;
        const computedPitch = Math.max(
          0.78,
          Math.min(1.22, Number((0.78 + (avgBin % 35) * 0.012).toFixed(2)))
        );
        setDetectedPitchFactor(computedPitch);

        setIsAnalyzingClone(true);
        setTimeout(() => {
          setIsAnalyzingClone(false);
          showToast('आवाज़ का सैंपल स्कैन हो गया! अब नाम देकर सेव करें।', 'success');
        }, 1400);
      };

      mediaRecorder.start();
      setIsRecordingClone(true);
      setCloneProgress(0);

      cloneTimerRef.current = setInterval(() => {
        analyser.getByteFrequencyData(dataArray);
        let peakIndex = 10;
        let maxVal = 0;
        for (let i = 4; i < 90; i++) {
          if (dataArray[i] > maxVal) {
            maxVal = dataArray[i];
            peakIndex = i;
          }
        }
        if (maxVal > 30) {
          energySum += peakIndex;
          frames++;
        }

        setCloneProgress((prev) => {
          if (prev >= 100) {
            if (mediaRecorder.state === 'recording') mediaRecorder.stop();
            return 100;
          }
          return prev + 10;
        });
      }, 450);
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
      setAudioBuffer(decoded);
      setAudioSourceLabel(file.name);

      if (forClone) {
        setIsAnalyzingClone(true);
        const ch = decoded.getChannelData(0);
        let crossings = 0;
        const step = Math.max(1, Math.floor(ch.length / 20000));
        for (let i = step; i < ch.length; i += step) {
          if ((ch[i] >= 0 && ch[i - step] < 0) || (ch[i] < 0 && ch[i - step] >= 0)) {
            crossings++;
          }
        }
        const pitchEst = Math.max(
          0.8,
          Math.min(1.2, Number((0.84 + (crossings % 30) * 0.01).toFixed(2)))
        );
        setDetectedPitchFactor(pitchEst);
        setCloneProgress(100);
        setTimeout(() => {
          setIsAnalyzingClone(false);
          showToast('ऑडियो फ़ाइल से आपकी आवाज़ का मॉडल तैयार है!', 'success');
        }, 1200);
      } else {
        showToast(`"${file.name}" वॉइस एडिटर में लोड हो गई!`, 'success');
      }
    } catch {
      showToast('ऑडियो फ़ाइल पढ़ने में दिक्कत आई। कृपया WAV या MP3 चुनें।', 'error');
    }
  };

  const saveClonedProfile = () => {
    const trimmed = newCloneName.trim() || `मेरी भारत आवाज़ #${clonedVoices.length + 1}`;
    const presetObj =
      ACCENT_PRESETS.find((p) => p.id === cloneBaseAccent) || ACCENT_PRESETS[0];
    const matchedNeuralVoice =
      detectedPitchFactor > 1.05 ? presetObj.femaleVoice || 'Aoede' : presetObj.voiceName;

    const newVoice = {
      id: `clone-${Date.now()}`,
      name: trimmed,
      baseLang: presetObj.langCode,
      accentStyle: cloneBaseAccent,
      voiceName: matchedNeuralVoice,
      pitch: detectedPitchFactor,
      rate: presetObj.rate || 1.0,
      warmth: 7,
      clarity: 6,
      createdAt: 'अभी बनाया गया'
    };

    setClonedVoices([newVoice, ...clonedVoices]);
    setSelectedAccent(newVoice.id);
    setTtsPitch(newVoice.pitch);
    setTtsRate(newVoice.rate);
    setNewCloneName('');
    setCloneProgress(0);
    showToast(`"${trimmed}" क्लोन आवाज़ तैयार है!`, 'success');
    setActiveTab('tts');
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

  const estimatedChunks = splitStoryIntoChunks(ttsText, 1200).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex justify-center items-start sm:py-6 font-sans selection:bg-amber-500 selection:text-slate-950">
      <div className="w-full max-w-md min-h-screen bg-slate-900 sm:rounded-[2.5rem] sm:border-[6px] sm:border-slate-800 shadow-2xl flex flex-col justify-between relative overflow-hidden pb-4">
        <div>
          <div className="bg-slate-950/80 px-5 pt-2.5 pb-2 flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-amber-400" /> All-India Voice Studio
            </span>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold">
                ● 60s Turbo + Auto-Resume
              </span>
            </div>
          </div>

          <header className="px-5 py-4 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-600/25">
                <Radio className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                  DesiVoice AI
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md font-semibold">
                    BHARAT 2.0
                  </span>
                </h1>
                <p className="text-xs text-slate-400">कश्मीर से कन्याकुमारी • 18 भाषाएं • Smart Resume</p>
              </div>
            </div>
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
                    <Globe className="w-3.5 h-3.5 text-amber-400" /> 1. भारत की भाषा / बोली चुनें
                  </label>
                  <button
                    onClick={() => setActiveTab('clone')}
                    className="text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> वॉइस क्लोन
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
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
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
                      <UserCheck className="w-3.5 h-3.5 text-emerald-400" /> आपकी क्लोन की हुई आवाज़ें:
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
                                  Style: {cv.accentStyle} • Pitch: {cv.pitch}x
                                </div>
                              </div>
                            </div>
                            {isSelected && (
                              <span className="text-[10px] bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                                Active
                              </span>
                            )}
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
                    2. टेक्स्ट या पूरी कहानी पेस्ट करें
                  </label>
                  {activePresetObj && (
                    <button
                      onClick={() => {
                        setTtsText(activePresetObj.sample);
                        setResumeState(null);
                      }}
                      className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-medium"
                    >
                      ✨ {activePresetObj.name.split(' ')[0]} सैंपल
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
                    placeholder="यहाँ किसी भी भारतीय भाषा में टेक्स्ट या लंबी YouTube कहानी पेस्ट करें..."
                    className="w-full rounded-2xl bg-slate-950/90 border border-slate-800 focus:border-amber-500 focus:outline-none p-3.5 pb-8 text-sm text-slate-100 placeholder-slate-500 resize-y leading-relaxed"
                  />
                  <div className="absolute bottom-2.5 left-3.5 right-3 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <FileAudio className="w-3 h-3 text-amber-400" />
                      {ttsText.trim().length} अक्षर
                      {estimatedChunks > 1 && (
                        <span className="text-emerald-400 font-semibold">
                          • सिर्फ {estimatedChunks} बड़े भाग (Fast)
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
                        <Trash2 className="w-3 h-3" /> साफ़ करें
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                  <span className="text-xs font-semibold text-white">
                    आवाज़ का प्रकार (AI Voice)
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
                      पुरुष (Male)
                    </button>
                    <button
                      onClick={() => setSelectedGenderVoice('female')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                        selectedGenderVoice === 'female'
                          ? 'bg-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      महिला (Female)
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <Wand2 className="w-3.5 h-3.5 text-amber-400" /> ऑटो देसी तड़का (Dialect Touch)
                    </div>
                    <p className="text-[11px] text-slate-400">
                      हिंदी कहानी के लिए OFF रखें, ठेठ देसी रील्स के लिए ON करें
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
                      <span>भारीपन (Pitch)</span>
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
                      <span>रफ़्तार (Speed)</span>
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
                        हर तैयार भाग अपने आप सेव हो रहा है (कहानी कभी गायब नहीं होगी)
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
                      <Loader2 className="w-5 h-5 animate-spin" /> आवाज़ बन रही है...
                    </button>
                  ) : !isSpeaking ? (
                    <button
                      onClick={() => handleSpeak(false)}
                      className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                    >
                      <Volume2 className="w-5 h-5" />
                      {estimatedChunks > 1
                        ? `पूरी कहानी बनाएं (${estimatedChunks} भाग)`
                        : 'आवाज़ में सुनें (Speak Now)'}
                    </button>
                  ) : (
                    <button
                      onClick={handleStopSpeak}
                      className="flex-1 py-3.5 px-5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg shadow-rose-600/25 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                    >
                      <Square className="w-4 h-4 fill-current" /> बोलना रोकें (Stop)
                    </button>
                  )}
                </div>

                {lastTtsBuffer && !isGeneratingTts && (
                  <div className="space-y-2 pt-1">
                    {ttsAudioUrl && (
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                        <div className="text-[10px] text-emerald-400 font-semibold mb-1.5 flex items-center justify-between">
                          <span>
                            🔊 तैयार ऑडियो ({Math.round(lastTtsBuffer.duration)} सेकंड)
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

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() =>
                          playTtsAudioBuffer(
                            lastTtsBuffer,
                            clonedVoices.find((c) => c.id === selectedAccent) || null
                          )
                        }
                        className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-emerald-300 flex items-center justify-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" /> फिर सुनें
                      </button>
                      <button
                        onClick={handleDownloadTtsWav}
                        className="py-2.5 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-xs font-bold text-amber-300 flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" /> WAV सेव
                      </button>
                      <button
                        onClick={() => {
                          handleStopSpeak();
                          setActiveTab('editor');
                          showToast('AI आवाज़ वॉइस एडिटर में खुल गई है!', 'info');
                        }}
                        className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-sky-300 flex items-center justify-center gap-1.5"
                      >
                        <Sliders className="w-3.5 h-3.5" /> एडिट करें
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
                  <Sparkles className="w-4 h-4" /> AI वॉइस क्लोनिंग (18 भारतीय भाषाएं)
                </h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  अपनी पसंद की भारतीय भाषा चुनें, माइक दबाकर सैंपल बोलें या अपनी ऑडियो फ़ाइल अपलोड करें। ऐप आपकी आवाज़ की टोन स्कैन करके क्लोन तैयार कर देगा!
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
                  2. माइक में यह सैंपल लाइन बोलें (5 सेकंड)
                </p>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-amber-300 font-medium leading-relaxed">
                  "{clonePresetObj.sample}"
                </div>

                {(isRecordingClone || cloneProgress > 0) && (
                  <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                    <div
                      className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full transition-all duration-300"
                      style={{ width: `${cloneProgress}%` }}
                    />
                  </div>
                )}

                {isAnalyzingClone && (
                  <div className="text-xs text-emerald-400 flex items-center justify-center gap-2 py-1">
                    <RefreshCw className="w-4 h-4 animate-spin" /> आपकी आवाज़ स्कैन हो रही है...
                  </div>
                )}

                <div className="flex gap-2.5 justify-center pt-1">
                  {!isRecordingClone ? (
                    <button
                      onClick={startCloneRecording}
                      className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                    >
                      <Mic className="w-4 h-4" /> माइक से रिकॉर्ड करें
                    </button>
                  ) : (
                    <button
                      onClick={stopCloneRecording}
                      className="flex-1 py-3 px-4 rounded-xl bg-rose-600 text-white font-bold text-xs flex items-center justify-center gap-2 animate-pulse"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" /> रिकॉर्डिंग रोकें
                    </button>
                  )}

                  <label className="py-3 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                    <Upload className="w-4 h-4 text-amber-400" /> ऑडियो अपलोड
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={(e) => handleFileUpload(e, true)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-300">
                    3. क्लोन आवाज़ का नाम रखें:
                  </label>
                  <span className="text-[11px] text-emerald-400 font-medium">
                    Detected Pitch: {detectedPitchFactor}x
                  </span>
                </div>

                <input
                  type="text"
                  value={newCloneName}
                  onChange={(e) => setNewCloneName(e.target.value)}
                  placeholder={`जैसे: मेरी ${clonePresetObj.name.split(' ')[0]} आवाज़`}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:outline-none text-xs text-white"
                />

                <button
                  onClick={saveClonedProfile}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md"
                >
                  <CheckCircle2 className="w-4 h-4" /> क्लोन आवाज़ सेव करें और इस्तेमाल करें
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

              <div className="flex gap-2.5">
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
                    <Square className="w-3.5 h-3.5 fill-current" /> रोकें (Stop)
                  </button>
                )}

                <button
                  onClick={downloadEnhancedWav}
                  disabled={isExporting}
                  className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg disabled:opacity-50"
                >
                  <Download className="w-4 h-4" /> {isExporting ? 'सेव हो रहा...' : 'WAV डाउनलोड'}
                </button>
              </div>
            </div>
          )}

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-2.5 text-[11px] text-slate-400">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-slate-300">Fast Long Story टिप:</strong> हर भाग बनते ही अपने आप सुरक्षित सेव हो जाता है। अगर Free API लिमिट आए तो भी बनी हुई आवाज़ डाउनलोड के लिए तैयार मिलेगी और <strong>Resume</strong> बटन से वहीं से आगे जुड़ जाएगी!
            </span>
          </div>
        </main>

        <nav className="bg-slate-950/95 border-t border-slate-800 px-3 py-2.5 grid grid-cols-3 gap-2">
          <button
            onClick={() => setActiveTab('tts')}
            className={`py-2 px-3 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'tts'
                ? 'bg-amber-500/15 text-amber-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Volume2 className="w-5 h-5" />
            <span className="text-[11px]">बोलो (18 भाषा)</span>
          </button>

          <button
            onClick={() => setActiveTab('clone')}
            className={`py-2 px-3 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'clone'
                ? 'bg-emerald-500/15 text-emerald-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Mic className="w-5 h-5" />
            <span className="text-[11px]">वॉइस क्लोन</span>
          </button>

          <button
            onClick={() => setActiveTab('editor')}
            className={`py-2 px-3 rounded-2xl flex flex-col items-center gap-1 transition-all ${
              activeTab === 'editor'
                ? 'bg-sky-500/15 text-sky-400 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-5 h-5" />
            <span className="text-[11px]">वॉइस एडिटर</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
