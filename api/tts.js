export default async function handler(req, res) {
  // APK और Web दोनों के लिए CORS अनुमति
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Only POST requests allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server par GEMINI_API_KEY set nahi hai' });
  }

  try {
    const { promptText, voiceName = 'Orus' } = req.body || {};

    if (!promptText || typeof promptText !== 'string') {
      return res.status(400).json({ error: 'Text dena zaroori hai' });
    }

    // बहुत लंबे टेक्स्ट से सर्वर क्रैश रोकने के लिए 3000 अक्षरों की सीमा
    const safeText = promptText.slice(0, 3000);

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`;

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

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: errText });
    }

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
  } catch (error) {
    return res.status(500).json({ error: error.message || 'TTS Server Error' });
  }
}
