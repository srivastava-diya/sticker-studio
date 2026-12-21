// Visitor count, stored in Upstash Redis (added to the Vercel project from its Storage tab).
// GET returns the count; POST adds one visitor and returns the new count.
const KEY = 'sticker-studio:visitors';

export default async function handler(req, res) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  res.setHeader('Cache-Control', 'no-store');
  if (!url || !token) { res.status(503).json({ error: 'not set up' }); return; }
  if (req.method !== 'GET' && req.method !== 'POST') { res.status(405).end(); return; }

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(req.method === 'POST' ? ['INCR', KEY] : ['GET', KEY]),
    });
    const data = await r.json();
    if (!r.ok || data.error) { throw new Error(data.error || 'redis error'); }
    res.status(200).json({ count: Number(data.result) || 0 });
  } catch (e) {
    res.status(502).json({ error: 'count unavailable' });
  }
}
