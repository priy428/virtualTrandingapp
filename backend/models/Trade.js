const mongoose = require('mongoose');


const tradeSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
symbol: String,
assetType: String, // 'stock'|'forex'|'crypto' etc.
side: String, // 'buy'|'sell'
quantity: Number,
price: Number, // executed price
orderType: String, // 'market'|'limit'
status: String, // 'filled'|'cancelled'|'open'
pnl: { type: Number, default: 0 }
}, { timestamps: true });


module.exports = mongoose.model('Trade', tradeSchema);