const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Entry = require('../models/Entry');
const authMiddleware = require("../middleware/AuthMiddleware");

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';



// Get all entries for logged-in user
router.get('/', authMiddleware, async (req, res) => {
    try {
        const entries = await Entry.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(entries);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create a new entry
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { date, mood, content } = req.body;
        const newEntry = new Entry({
            user: req.user.id,
            date,
            mood,
            content
        });
        const savedEntry = await newEntry.save();
        res.status(201).json(savedEntry);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
