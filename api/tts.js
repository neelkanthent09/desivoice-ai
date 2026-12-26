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

  // कॉमा (,), स्पेस या नई लाइन से अलग की गईं सभी 10-50+ API Keys सुरक्षित रूप से पढ़ें
  const rawKeys = process.env.GEMINI_API_KEY || '';
  const apiKeys = rawKeys
    .split(/[\n,]+/)
    .map((k) => k.replace(/['"\s]/g, '').trim())
    .filter((k) => k.startsWith('AIza'));

  if (apiKeys.length === 0) {
    return res.status(500).json({ error: 'Server par sahi GEMINI_API_KEY set nahi hai' });
  }

  try {
    const { promptText, voiceName = 'Charon', chunkIndex = 0 } = req.body || {};

    if (!promptText || typeof promptText !== 'string') {
      return res.status(400).json({ error: 'Text dena zaroori hai' });
    }

    const safeText = promptText.slice(0, 5000);
    let lastErrorText = 'TTS API Error';
    let lastStatus = 500;

    // हर भाग (chunkIndex) के लिए अगली API Key से शुरुआत करें (Key 1 -> Key 2 -> Key 3 ... -> Key 13)
    const startIdx =
      typeof chunkIndex === 'number' && chunkIndex >= 0
        ? chunkIndex % apiKeys.length
        : Math.floor(Math.random() * apiKeys.length);

    for (let offset = 0; offset < apiKeys.length; offset++) {
      const keyIdx = (startIdx + offset) % apiKeys.length;
      const currentKey = apiKeys[keyIdx];
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${currentKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: safeText }] }],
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

      if (response.ok) {
        const result = await response.json();
        const part = result?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
        const audioData = part?.inlineData?.data;
        const mimeType = part?.inlineData?.mimeType || 'audio/L16;rate=24000';

        if (!audioData) {
          return res.status(500).json({ error: 'AI se audio nahi mila' });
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
      lastErrorText = await response.text();

      // अगर किसी 1 Key का कोटा खत्म हो या लिमिट आए, तो बिना रुके तुरंत अगली Key आज़माएं!
      if (
        (response.status === 429 || response.status === 403 || response.status >= 500) &&
        offset < apiKeys.length - 1
      ) {
        continue;
      }
      break;
    }

    return res.status(lastStatus).json({ error: lastErrorText });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'TTS Server Error' });
  }
}
