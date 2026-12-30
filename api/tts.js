export const maxDuration = 60;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Only POST requests allowed' });
  }

  // AQ... और AIza... दोनों तरह की सारी Keys (कॉमा, स्पेस या नई लाइन से अलग की हुई) स्मार्ट तरीके से निकालें
  const rawKeys = process.env.GEMINI_API_KEY || '';
  const parsedKeys = rawKeys
    .split(/[\s,;]+/)
    .map((k) => k.trim().replace(/^["']+|["']+$/g, ''))
    .filter((k) => k.length >= 16);
  const apiKeys = [...new Set(parsedKeys)];

  if (apiKeys.length === 0) {
    return res.status(500).json({
      error: 'Vercel Server par GEMINI_API_KEY nahi mili! Settings -> Environment Variables check karein.'
    });
  }

  const { action, promptText, voiceName = 'Charon', chunkIndex, referenceAudioBase64 = null } = req.body || {};

  // Settings टैब से 1-क्लिक में चेक करने के लिए कि सर्वर पर कितनी Keys लोड हुई हैं
  if (action === 'checkKeys') {
    return res.status(200).json({
      ok: true,
      totalKeys: apiKeys.length,
      maskedKeys: apiKeys.map((k, idx) => `Key #${idx + 1}: ${k.slice(0, 6)}...${k.slice(-4)}`)
    });
  }

  if (!promptText || typeof promptText !== 'string') {
    return res.status(400).json({ error: 'Text dena zaroori hai' });
  }

  const safeText = promptText.slice(0, 4500);
  const startTime = Date.now();
  let lastErrorText = 'TTS API Error';
  let lastStatus = 500;
  let triedCount = 0;

  const startIdx =
    typeof chunkIndex === 'number' && chunkIndex >= 0
      ? chunkIndex % apiKeys.length
      : Math.floor(Math.random() * apiKeys.length);

  for (let offset = 0; offset < apiKeys.length; offset++) {
    // Vercel के 60s टाइमआउट से बचने के लिए 46s के बाद सुरक्षित बाहर आएं
    if (Date.now() - startTime > 46000) {
      break;
    }

    const keyIdx = (startIdx + offset) % apiKeys.length;
    const currentKey = apiKeys[keyIdx];
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(currentKey)}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 34000);

    try {
      triedCount++;
              const parts = [{ text: safeText }];
        if (referenceAudioBase64 && typeof referenceAudioBase64 === 'string') {
          parts.unshift({
            inlineData: {
              mimeType: 'audio/wav',
              data: referenceAudioBase64
            }
          });
        }
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts }],

          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName }
              }
            }
          },
          model: 'gemini-2.5-flash-preview-tts'
        })
      });
      clearTimeout(timer);

      if (response.ok) {
        const result = await response.json();
        const part = result?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
        const audioData = part?.inlineData?.data;
        const mimeType = part?.inlineData?.mimeType || 'audio/L16;rate=24000';

        if (!audioData) {
          lastStatus = 500;
          lastErrorText = 'Empty audio from model';
          continue;
        }

        const rateMatch = mimeType.match(/rate=(\d+)/);
        const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;

        return res.status(200).json({
          audioData,
          sampleRate,
          usedKeySlot: keyIdx + 1,
          totalKeys: apiKeys.length
        });
      }

      lastStatus = response.status;
      const errBody = await response.text();
      lastErrorText = `Key #${keyIdx + 1} (${response.status}): ${errBody.slice(0, 180)}`;

      // कोई भी Key फेल हो तो रुको मत, तुरंत अगली Key ट्राई करो!
      continue;
    } catch (err) {
      clearTimeout(timer);
      lastStatus = 504;
      lastErrorText = `Key #${keyIdx + 1} timeout/network: ${err.message || 'Aborted'}`;
      continue;
    }
  }

  return res.status(lastStatus).json({
    error: lastErrorText,
    totalKeys: apiKeys.length,
    triedCount
  });
}
