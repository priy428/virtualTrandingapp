const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


const router = express.Router();


// Register
router.post('/register', async (req, res) => {
const { email, password, name } = req.body;
if (!email || !password) return res.status(400).json({ message: 'email & password required' });
try {
const existing = await User.findOne({ email });
if (existing) return res.status(400).json({ message: 'Email taken' });
const passwordHash = await bcrypt.hash(password, 10);
const user = new User({ email, passwordHash, name });
await user.save();
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
res.json({ token, user: { id: user._id, email: user.email, name: user.name, balance: user.balance } });
} catch (e) { res.status(500).json({ message: e.message }); }
});


// Login
router.post('/login', async (req, res) => {
const { email, password } = req.body;
try {
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid creds' });
const ok = await bcrypt.compare(password, user.passwordHash);
if (!ok) return res.status(400).json({ message: 'Invalid creds' });
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
res.json({ token, user: { id: user._id, email: user.email, name: user.name, balance: user.balance } });
} catch (e) { res.status(500).json({ message: e.message }); }
});


module.exports = router;