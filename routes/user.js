const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Middleware to protect routes
const protect = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) return res.status(401).json({ success: false, message: 'Not authorized' });

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'linguaverse_secret');
        req.user = await User.findById(decoded.id);
        next();
    } catch (error) {
        res.status(401).json({ success: false, message: 'Not authorized' });
    }
};

// Get user profile
router.get('/profile', protect, async (req, res) => {
    res.json({ success: true, user: req.user });
});

// Update profile
router.put('/profile', protect, async (req, res) => {
    try {
        const { fullName, preferredLanguage, favoriteLanguages } = req.body;
        const user = await User.findByIdAndUpdate(req.user._id, {
            fullName, preferredLanguage, favoriteLanguages
        }, { new: true });
        res.json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Save translation to history
router.post('/history', protect, async (req, res) => {
    try {
        const { sourceText, translatedText, sourceLang, targetLang, type } = req.body;
        const user = await User.findById(req.user._id);
        user.translationHistory.push({ sourceText, translatedText, sourceLang, targetLang, type });
        user.totalTranslations += 1;
        if (user.translationHistory.length > 100) {
            user.translationHistory = user.translationHistory.slice(-100);
        }
        await user.save();
        res.json({ success: true, totalTranslations: user.totalTranslations });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get translation history
router.get('/history', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.json({ success: true, history: user.translationHistory.reverse().slice(0, 50) });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
