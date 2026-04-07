const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// In-memory user store
const offlineUsers = new Map();

const JWT_SECRET = process.env.JWT_SECRET || 'linguaverse_secret_2026';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

const signToken = (payload) => jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRE });

// ===================== SIGNUP =====================
router.post('/signup', async (req, res) => {
    const { fullName, email, password, confirmPassword } = req.body;
    const isDbConnected = req.app.get('isDbConnected');

    console.log(`[AUTH] Signup Request. DB Connected: ${isDbConnected}`);

    if (isDbConnected !== true) {
        console.log('[AUTH] DB is OFFLINE. Executing offline signup logic.');
        const emailKey = email?.toLowerCase().trim();
        if (!emailKey) return res.status(400).json({ success: false, message: 'Invalid email' });

        if (offlineUsers.has(emailKey)) {
            return res.status(400).json({ success: false, message: 'Email already registered (Offline)' });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const userId = 'offline_' + Date.now();
            offlineUsers.set(emailKey, { id: userId, fullName, email: emailKey, password: hashedPassword });

            return res.status(201).json({
                success: true,
                token: signToken({ id: userId, email: emailKey }),
                user: { id: userId, fullName, email, totalTranslations: 0 }
            });
        } catch (err) {
            return res.status(500).json({ success: false, message: 'Signup failed' });
        }
    }

    // ONLINE MODE
    try {
        console.log('[AUTH] DB is ONLINE. Executing MongoDB signup.');
        const User = require('../models/User');
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ success: false, message: 'Email already registered' });

        const user = await User.create({ fullName, email, password });
        return res.status(201).json({
            success: true,
            token: signToken({ id: user._id.toString(), email: user.email }),
            user: { id: user._id, fullName: user.fullName, email: user.email, totalTranslations: 0 }
        });
    } catch (err) {
        console.error('[AUTH] MongoDB Error:', err.message);
        return res.status(500).json({ success: false, message: err.message });
    }
});

// ===================== LOGIN =====================
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const isDbConnected = req.app.get('isDbConnected');

    if (isDbConnected !== true) {
        const emailKey = email?.toLowerCase().trim();
        const stored = offlineUsers.get(emailKey);
        if (!stored) return res.status(401).json({ success: false, message: 'Account not found (Offline)' });

        const match = await bcrypt.compare(password, stored.password);
        if (!match) return res.status(401).json({ success: false, message: 'Invalid password' });

        return res.json({
            success: true,
            token: signToken({ id: stored.id, email: emailKey }),
            user: { id: stored.id, fullName: stored.fullName, email: stored.email, totalTranslations: 0 }
        });
    }

    try {
        const User = require('../models/User');
        const user = await User.findOne({ email }).select('+password');
        if (user && (await user.comparePassword(password))) {
            return res.json({
                success: true,
                token: signToken({ id: user._id.toString(), email: user.email }),
                user: { id: user._id, fullName: user.fullName, email: user.email, totalTranslations: user.totalTranslations || 0 }
            });
        }
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    } catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
});

// ===================== VERIFY =====================
router.get('/verify', (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) return res.status(401).json({ success: false, message: 'No token' });
        const decoded = jwt.verify(token, JWT_SECRET);
        res.json({ success: true, user: { id: decoded.id, email: decoded.email, fullName: 'User' } });
    } catch {
        res.status(401).json({ success: false, message: 'Invalid token' });
    }
});

module.exports = router;
