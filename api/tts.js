// Vercel फ्री प्लान में 10 सेकंड की जगह पूरे 60 सेकंड का टाइमआउट चालू करें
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

  const rawKeys = process.env.GEMINI_API_KEY || '';
  // कॉमा (,) से अलग की गई एक या एक से ज़्यादा API Keys सपोर्ट
  const apiKeys = rawKeys
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);

  if (apiKeys.length === 0) {
    return res.status(500).json({ error: 'Server par GEMINI_API_KEY set nahi hai' });
  }

  try {
    const { promptText, voiceName = 'Charon' } = req.body || {};

    if (!promptText || typeof promptText !== 'string') {
      return res.status(400).json({ error: 'Text dena zaroori hai' });
    }

    const safeText = promptText.slice(0, 5000);
    let lastErrorText = 'TTS API Error';
    let lastStatus = 500;

    // अगर एक Key पर 429 कोटा खत्म हो जाए, तो अपने आप अगली Key आज़माएं
    for (let i = 0; i < apiKeys.length; i++) {
      const currentKey = apiKeys[i];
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

        return res.status(200).json({ audioData, sampleRate });
      }

      lastStatus = response.status;
      lastErrorText = await response.text();

      // अगर 429 (Quota limit) है और हमारे पास दूसरी Key है, तो अगली Key ट्राई करें
      if (response.status === 429 && i < apiKeys.length - 1) {
        continue;
      }
      break;
    }

    return res.status(lastStatus).json({ error: lastErrorText });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'TTS Server Error' });
  }
}
