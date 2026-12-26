// Vercel Serverless Function: Creates a real Razorpay Order ID for Live Mode
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const keyId = process.env.VITE_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return res.status(500).json({ error: 'RAZORPAY_KEY_SECRET missing in Vercel Env' });
  }

  try {
    const { amount, planId, billingCycle } = req.body || {};
    const amountPaise = Math.round(Number(amount) * 100);
    if (!amountPaise || amountPaise < 100) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${auth}`
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt: `dv_${planId || 'plan'}_${Date.now()}`,
        notes: { plan_id: planId || '', billing_cycle: billingCycle || 'monthly' }
      })
    });

    const data = await rzpRes.json();
    if (!rzpRes.ok) {
      return res.status(rzpRes.status).json({ error: data?.error?.description || 'Order creation failed' });
    }

    return res.status(200).json({ orderId: data.id, amount: data.amount, currency: data.currency });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
