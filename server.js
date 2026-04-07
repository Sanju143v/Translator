const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const translateRoutes = require('./routes/translate');
const userRoutes = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 3001;

// Track DB state at the app level
app.set('isDbConnected', false);

// Security & Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/translate', translateRoutes);
app.use('/api/user', userRoutes);

app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// MongoDB Connection Logic
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/linguaverse';

// Disable buffering so Mongoose fails immediately if DB is not ready
mongoose.set('bufferCommands', false);

console.log('🔄 Attempting to connect to MongoDB...');
mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000 // Stop waiting after 5s
})
    .then(() => {
        console.log('✅ MongoDB Connected');
        app.set('isDbConnected', true);
    })
    .catch(err => {
        console.log('⚠️  MongoDB Connection Failed. Falling back to OFFLINE mode.');
        console.log('   (Offline mode uses in-memory sessions; data will clear on restart)');
        app.set('isDbConnected', false);
    });

// Start listening regardless of DB status
app.listen(PORT, () => {
    console.log(`🚀 Server live at http://localhost:${PORT}`);
});

module.exports = app;
