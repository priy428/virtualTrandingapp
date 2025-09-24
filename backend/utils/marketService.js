// Minimal market data service using Alpha Vantage (free tier) with in-memory cache.
const axios = require('axios');


const cache = new Map();
const TTL = Number(process.env.CACHE_TTL_SECONDS || 5) * 1000;


async function fetchQuote(symbol, type = 'stock') {
const key = `${type}:${symbol}`;
const now = Date.now();
if (cache.has(key)) {
const { ts, data } = cache.get(key);
if (now - ts < TTL) return data;
}


// For demo: use Alpha Vantage's GLOBAL_QUOTE for stocks/forex.
const apiKey = process.env.ALPHA_VANTAGE_KEY;
try {
let url;
if (type === 'crypto') {
// AlphaVantage crypto quote
url = `https://www.alphavantage.co/query?function=CURRENCY_EXCHANGE_RATE&from_currency=${symbol}&to_currency=USD&apikey=${apiKey}`;
} else {
url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;
}
const resp = await axios.get(url, { timeout: 5000 });
const data = resp.data;
// parse gracefully
let price = null;
if (data['Global Quote'] && data['Global Quote']['05. price']) {
price = parseFloat(data['Global Quote']['05. price']);
} else if (data['Realtime Currency Exchange Rate'] && data['Realtime Currency Exchange Rate']['5. Exchange Rate']) {
price = parseFloat(data['Realtime Currency Exchange Rate']['5. Exchange Rate']);
}
const out = { symbol, price, raw: data };
cache.set(key, { ts: now, data: out });
return out;
} catch (e) {
console.error('marketService fetch error', e.message);
return { symbol, price: null, error: e.message };
}
}


module.exports = { fetchQuote };