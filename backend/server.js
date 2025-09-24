// 
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const adminRoutes = require('./routes/admin.js');
const authRoutes = require('./routes/auth.js');
const marketRoutes = require('./routes/market.js');
const tradeRoutes = require('./routes/trades.js');
const helmet = require('helmet');


dotenv.config(); // ✅ load .env first

const app = express();
app.use(express.json());
app.use('/api/admin', adminRoutes);
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      connectSrc: ["'self'", "http://localhost:4000"], // allow backend connections
      // add other directives as needed
    },
  })
);

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI; // ✅ must exist

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not defined in .env file");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
