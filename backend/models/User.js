// const mongoose = require('mongoose');

// const User = mongoose.models.User || mongoose.model("User", userSchema);
// module.exports = User;

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true, required: true },
    passwordHash: { type: String, required: true },
    name: { type: String, trim: true },
    balance: {
      type: Number,
      default:
        Number(process.env.DEFAULT_BALANCE) && !isNaN(Number(process.env.DEFAULT_BALANCE))
          ? Number(process.env.DEFAULT_BALANCE)
          : 10000,
    },
    isAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ✅ Prevent OverwriteModelError by reusing existing model
const User = mongoose.models.User || mongoose.model("User", userSchema);

module.exports = User;
