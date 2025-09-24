const express = require('express');
const { fetchQuote } = require('../utils/marketService');
const auth = require('../middleware/auth');
const router = express.Router();


// public quick quote
router.get('/quote', async (req, res) => {
const symbol = req.query.symbol;
const type = req.query.type || 'stock';
if (!symbol) return res.status(400).json({ message: 'symbol required' });
const q = await fetchQuote(symbol, type);
res.json(q);
});


// optionally a protected endpoint for aggregated prices
router.get('/portfolio-prices', auth, async (req, res) => {
// example: front-end can ask for multiple symbols and we fetch them sequentially
const symbols = (req.query.symbols || '').split(',').filter(Boolean);
const results = [];
for (const s of symbols) {
results.push(await fetchQuote(s));
}
res.json(results);
});


module.exports = router;