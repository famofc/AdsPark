const { kv } = require('@vercel/kv');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  try {
    if (req.method === 'GET') {
      const db = await kv.get('adspark:db');
      return res.status(200).json(db || {});
    }

    if (req.method === 'POST') {
      const db = req.body;
      if (!db || typeof db !== 'object') {
        return res.status(400).json({ ok: false, error: 'Invalid DB payload' });
      }

      // Poori DB save karo
      await kv.set('adspark:db', db);

      // Users ka alag JSON
      await kv.set('adspark:users', db.users || []);

      // Payment ka alag JSON
      await kv.set('adspark:payments', {
        paymentRequests: db.paymentRequests || [],
        withdrawals:     db.withdrawals     || [],
        transactions:    db.transactions    || [],
        updatedAt:       Date.now()
      });

      return res.status(200).json({ ok: true, savedAt: Date.now() });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    console.error('api/db error:', e);
    return res.status(500).json({ ok: false, error: e.message });
  }
};