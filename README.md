# 🌍 LinguaVerse — AI-Powered Multilingual Translator

> Break Every Language Barrier. Translate text, speech, and voice across 1000+ languages with AI-powered celebrity voice synthesis.

## ✨ Features

### 🔤 Text-to-Text Translation
- Translate between **1000+ languages** worldwide
- Auto-detect source language
- Quick phrase book with common expressions
- Real-time auto-translate as you type
- Copy, share, and listen to translations

### 🔊 Text-to-Speech
- Translate text and hear it spoken aloud
- **50+ voice options** including celebrity voices
- Customizable speed, pitch, and volume
- Audio visualizer with real-time waveform

### 🎤 Speech-to-Speech Translation
- Speak in any language, hear translation in another
- Real-time speech recognition
- Waveform visualization during recording
- Choose output voice from 50+ options

### 🌟 Celebrity Voice Studio
- **Narendra Modi** — Deep, authoritative Hindi voice
- **Virat Kohli** — Energetic, youthful voice
- **Donald Trump** — Bold, distinctive speaking style
- **Shah Rukh Khan** — Charming Bollywood flair
- **Amitabh Bachchan** — Iconic deep baritone
- **Morgan Freeman** — The voice of God
- **Rajinikanth** — Tamil Superstar Thalaivar
- And 40+ more celebrities, professional voices, characters & regional accents

### 🌐 1000+ Languages
Indian Languages: Kannada, Hindi, Tamil, Telugu, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia, and 30+ more
World Languages: All major European, Asian, African, Pacific, and American indigenous languages

### 🔐 User Authentication
- Secure login/signup with JWT tokens
- Translation history tracking
- Favorite languages & preferences

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB (optional, for user accounts)

### Installation
```bash
git clone https://github.com/Sanju143v/Translator.git
cd Translator
npm install
```

### Run
```bash
npm start
```
Open **http://localhost:3000** in your browser.

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express 5 |
| Database | MongoDB + Mongoose |
| Translation API | MyMemory Translation API |
| Speech | Web Speech API (Recognition + Synthesis) |
| Auth | JWT + bcrypt |
| Security | Helmet, CORS, Rate Limiting |

## 📁 Project Structure

```
Translator/
├── server.js           # Express server entry
├── .env                # Environment variables
├── package.json        # Dependencies & scripts
├── models/
│   └── User.js         # MongoDB user model
├── routes/
│   ├── auth.js         # Login/signup endpoints
│   ├── translate.js    # Translation API
│   └── user.js         # User profile & history
└── public/
    ├── index.html      # Main SPA page
    ├── styles.css      # Complete styling
    ├── languages.js    # 1000+ languages database
    ├── voices.js       # 50+ voice configurations
    └── app.js          # Client-side application logic
```

## 🎨 Design Features
- Dark glassmorphism theme with vibrant gradients
- Animated particle background
- 3D orbiting globe visualization
- Floating multilingual greeting words
- Audio waveform visualizer
- Smooth micro-animations
- Fully responsive design

---

**Made with ❤️ for a borderless world**