const { kv } = require('@vercel/kv');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const payments = (await kv.get('adspark:payments')) || {
      paymentRequests: [],
      withdrawals:     [],
      transactions:    []
    };
    return res.status(200).json(payments);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};