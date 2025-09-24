const express = require('express');
const auth = require('../middleware/auth');
const Trade = require('../models/Trade');
const User = require('../models/User');
const { fetchQuote } = require('../utils/marketService');


const router = express.Router();


// Place order (market / limit minimal implementation)
router.post('/place', auth, async (req, res) => {
const { symbol, side, quantity, orderType, limitPrice } = req.body;
if (!symbol || !side || !quantity || !orderType) return res.status(400).json({ message: 'missing fields' });
try {
// Fetch current price
const q = await fetchQuote(symbol);
let executedPrice = q.price;


if (orderType === 'limit') {
if (!limitPrice) return res.status(400).json({ message: 'limitPrice required for limit orders' });
// Very simple: if limit price condition met, fill immediately; otherwise create open order (not implemented fully)
if ((side === 'buy' && limitPrice >= executedPrice) || (side === 'sell' && limitPrice <= executedPrice)) {
executedPrice = limitPrice;
} else {
// create open order stub (we'll mark as open)
const openTrade = new Trade({ user: req.user._id, symbol, side, quantity, orderType, price: null, status: 'open' });
await openTrade.save();
return res.json({ message: 'Order placed as open (limit not hit)', trade: openTrade });
}
}


const cost = executedPrice * quantity;
const user = await User.findById(req.user._id);


if (side === 'buy') {
if (user.balance < cost) return res.status(400).json({ message: 'Insufficient balance' });
user.balance -= cost;
} else {
// For simplicity, we allow short-sell-like behavior; or you may implement holdings.
user.balance += cost; // assume instant credit for sell
}


await user.save();


const trade = new Trade({ user: req.user._id, symbol, side, quantity, orderType, price: executedPrice, status: 'filled' });
await trade.save();


res.json({ message: 'filled', trade, balance: user.balance });
} catch (e) { res.status(500).json({ message: e.message }); }
});


// get history for current user
router.get('/history', auth, async (req, res) => {
const trades = await Trade.find({ user: req.user._id }).sort({ createdAt: -1 });
res.json(trades);
});


module.exports = router;