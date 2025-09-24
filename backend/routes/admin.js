// import express from "express";
const express= require('express');
// import User from "../models/User.js"; // your User model
const User=require('../models/User.js');
// import { verifyAdmin } from "../middleware/auth.js"; // optional, if you add JWT auth

const router = express.Router();

/**
 * GET all users
 * @route GET /api/admin/users
 */
router.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching users" });
  }
});

/**
 * Reset a user balance
 * @route PUT /api/admin/users/:id/reset
 */
router.put("/users/:id/reset", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { balance: 10000 }, // reset to default balance
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "Balance reset", user });
  } catch (error) {
    res.status(500).json({ message: "Error resetting balance" });
  }
});

/**
 * Delete a user
 * @route DELETE /api/admin/users/:id
 */
router.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user" });
  }
});

/**
 * Add a new user
 * @route POST /api/admin/users
 */
router.post("/users", async (req, res) => {
  try {
    const { name, email, balance = 10000 } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({ name, email, balance });
    await newUser.save();

    res.status(201).json({ message: "User created", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Error creating user" });
  }
});

module.exports= router;
