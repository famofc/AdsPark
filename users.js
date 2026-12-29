const { kv } = require('@vercel/kv');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const users = (await kv.get('adspark:users')) || [];
    return res.status(200).json(users);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};