// ========== VOICES DATABASE ==========
const VOICES_DB = [
    // ===== PROFESSIONAL VOICES =====
    { id: 'news_m', name: 'News Anchor (Male)', emoji: '📰', category: 'professional', type: 'Broadcaster', pitch: 0.9, rate: 1.0, depth: 70, desc: 'Clear, authoritative news delivery' },
    { id: 'news_f', name: 'News Anchor (Female)', emoji: '📰', category: 'professional', type: 'Broadcaster', pitch: 1.15, rate: 1.0, depth: 55, desc: 'Professional female news voice' },
    { id: 'narrator', name: 'Documentary Narrator', emoji: '🎬', category: 'professional', type: 'Narrator', pitch: 0.85, rate: 0.85, depth: 80, desc: 'Rich, atmospheric storytelling voice' },
    { id: 'teacher_m', name: 'Professor (Male)', emoji: '👨‍🏫', category: 'professional', type: 'Educator', pitch: 0.95, rate: 0.9, depth: 65, desc: 'Patient, educational delivery' },
    { id: 'teacher_f', name: 'Professor (Female)', emoji: '👩‍🏫', category: 'professional', type: 'Educator', pitch: 1.1, rate: 0.9, depth: 50, desc: 'Clear, encouraging teaching voice' },
    { id: 'podcast', name: 'Podcast Host', emoji: '🎙️', category: 'professional', type: 'Host', pitch: 1.0, rate: 1.05, depth: 55, desc: 'Casual, engaging conversational style' },
    { id: 'audiobook', name: 'Audiobook Reader', emoji: '📚', category: 'professional', type: 'Reader', pitch: 0.9, rate: 0.8, depth: 75, desc: 'Soothing, immersive reading voice' },
    { id: 'corporate', name: 'Corporate Presenter', emoji: '💼', category: 'professional', type: 'Business', pitch: 0.95, rate: 1.0, depth: 60, desc: 'Professional business presentation voice' },
    { id: 'meditation', name: 'Meditation Guide', emoji: '🧘', category: 'professional', type: 'Wellness', pitch: 0.85, rate: 0.65, depth: 45, desc: 'Calm, soothing relaxation voice' },
    { id: 'sportscaster', name: 'Sports Commentator', emoji: '🏟️', category: 'professional', type: 'Broadcaster', pitch: 1.05, rate: 1.3, depth: 70, desc: 'Excited, energetic sports commentary' },
    { id: 'radio_dj', name: 'Radio DJ', emoji: '📻', category: 'professional', type: 'Entertainment', pitch: 1.0, rate: 1.1, depth: 65, desc: 'Upbeat, charismatic radio personality' },
    { id: 'doctor', name: 'Doctor / Medical', emoji: '🩺', category: 'professional', type: 'Medical', pitch: 0.9, rate: 0.85, depth: 60, desc: 'Calm, reassuring medical professional' },

    // ===== CHARACTER VOICES =====
    { id: 'robot', name: 'Robot / AI', emoji: '🤖', category: 'character', type: 'Sci-Fi', pitch: 0.5, rate: 0.9, depth: 90, desc: 'Mechanical, synthesized robotic voice' },
    { id: 'chipmunk', name: 'Chipmunk', emoji: '🐿️', category: 'character', type: 'Fun', pitch: 2.0, rate: 1.4, depth: 10, desc: 'High-pitched, fast squeaky voice' },
    { id: 'giant', name: 'Giant / Deep', emoji: '🦕', category: 'character', type: 'Fun', pitch: 0.4, rate: 0.6, depth: 100, desc: 'Ultra-deep, booming voice' },
    { id: 'fairy', name: 'Fairy / Elf', emoji: '🧚', category: 'character', type: 'Fantasy', pitch: 1.8, rate: 1.2, depth: 15, desc: 'Light, magical tinkling voice' },
    { id: 'villain', name: 'Villain', emoji: '🦹', category: 'character', type: 'Drama', pitch: 0.6, rate: 0.8, depth: 90, desc: 'Dark, menacing antagonist voice' },
    { id: 'santa', name: 'Santa Claus', emoji: '🎅', category: 'character', type: 'Holiday', pitch: 0.75, rate: 0.85, depth: 80, desc: 'Jolly, warm ho-ho-ho voice' },
    { id: 'pirate', name: 'Pirate', emoji: '🏴‍☠️', category: 'character', type: 'Adventure', pitch: 0.8, rate: 1.0, depth: 75, desc: 'Gruff, adventurous pirate voice' },
    { id: 'wizard', name: 'Wizard', emoji: '🧙', category: 'character', type: 'Fantasy', pitch: 0.7, rate: 0.75, depth: 85, desc: 'Mystical, ancient sorcerer voice' },
    { id: 'child_m', name: 'Young Boy', emoji: '👦', category: 'character', type: 'Youth', pitch: 1.6, rate: 1.1, depth: 20, desc: 'Innocent, youthful male child voice' },
    { id: 'child_f', name: 'Young Girl', emoji: '👧', category: 'character', type: 'Youth', pitch: 1.7, rate: 1.15, depth: 18, desc: 'Sweet, young female child voice' },
    { id: 'grandpa', name: 'Grandfather', emoji: '👴', category: 'character', type: 'Elderly', pitch: 0.7, rate: 0.7, depth: 85, desc: 'Wise, warm elderly male voice' },
    { id: 'grandma', name: 'Grandmother', emoji: '👵', category: 'character', type: 'Elderly', pitch: 1.1, rate: 0.7, depth: 50, desc: 'Gentle, caring elderly female voice' },

    // ===== REGIONAL VOICES =====
    { id: 'south_indian_m', name: 'South Indian Male', emoji: '🇮🇳', category: 'regional', type: 'Indian Regional', pitch: 0.9, rate: 0.95, depth: 65, desc: 'Tamil/Kannada accent male voice' },
    { id: 'south_indian_f', name: 'South Indian Female', emoji: '🇮🇳', category: 'regional', type: 'Indian Regional', pitch: 1.2, rate: 0.95, depth: 45, desc: 'Tamil/Kannada accent female voice' },
    { id: 'north_indian_m', name: 'North Indian Male', emoji: '🇮🇳', category: 'regional', type: 'Indian Regional', pitch: 0.85, rate: 1.0, depth: 70, desc: 'Hindi/Punjabi accent male voice' },
    { id: 'north_indian_f', name: 'North Indian Female', emoji: '🇮🇳', category: 'regional', type: 'Indian Regional', pitch: 1.15, rate: 1.0, depth: 50, desc: 'Hindi/Punjabi accent female voice' },
    { id: 'british_m', name: 'British Male', emoji: '🇬🇧', category: 'regional', type: 'European', pitch: 0.95, rate: 0.9, depth: 65, desc: 'Refined British English accent' },
    { id: 'british_f', name: 'British Female', emoji: '🇬🇧', category: 'regional', type: 'European', pitch: 1.2, rate: 0.9, depth: 45, desc: 'Elegant British female accent' },
    { id: 'american_m', name: 'American Male', emoji: '🇺🇸', category: 'regional', type: 'North American', pitch: 0.9, rate: 1.05, depth: 60, desc: 'Standard American male voice' },
    { id: 'american_f', name: 'American Female', emoji: '🇺🇸', category: 'regional', type: 'North American', pitch: 1.15, rate: 1.05, depth: 45, desc: 'Standard American female voice' },
    { id: 'australian_m', name: 'Australian Male', emoji: '🇦🇺', category: 'regional', type: 'Oceanian', pitch: 0.9, rate: 1.05, depth: 60, desc: 'Casual Australian accent' },
    { id: 'arabic_m', name: 'Arabic Male', emoji: '🇸🇦', category: 'regional', type: 'Middle Eastern', pitch: 0.85, rate: 0.9, depth: 75, desc: 'Arabic-accented voice' },
    { id: 'chinese_f', name: 'Chinese Female', emoji: '🇨🇳', category: 'regional', type: 'East Asian', pitch: 1.3, rate: 0.95, depth: 35, desc: 'Mandarin Chinese female voice' },
    { id: 'japanese_f', name: 'Japanese Female', emoji: '🇯🇵', category: 'regional', type: 'East Asian', pitch: 1.35, rate: 0.9, depth: 30, desc: 'Polite Japanese female voice' },
    { id: 'korean_m', name: 'Korean Male', emoji: '🇰🇷', category: 'regional', type: 'East Asian', pitch: 1.0, rate: 1.0, depth: 55, desc: 'Korean male voice' },
    { id: 'french_f', name: 'French Female', emoji: '🇫🇷', category: 'regional', type: 'European', pitch: 1.2, rate: 0.95, depth: 45, desc: 'Elegant French female voice' },
    { id: 'spanish_m', name: 'Spanish Male', emoji: '🇪🇸', category: 'regional', type: 'European', pitch: 0.95, rate: 1.1, depth: 60, desc: 'Passionate Spanish male voice' },
    { id: 'german_m', name: 'German Male', emoji: '🇩🇪', category: 'regional', type: 'European', pitch: 0.85, rate: 0.95, depth: 70, desc: 'Precise German male voice' },
    { id: 'russian_m', name: 'Russian Male', emoji: '🇷🇺', category: 'regional', type: 'European', pitch: 0.8, rate: 0.9, depth: 80, desc: 'Deep Russian male voice' },
    { id: 'african_m', name: 'African Male', emoji: '🌍', category: 'regional', type: 'African', pitch: 0.9, rate: 0.95, depth: 70, desc: 'West African accented voice' },
    { id: 'brazilian_f', name: 'Brazilian Female', emoji: '🇧🇷', category: 'regional', type: 'South American', pitch: 1.2, rate: 1.05, depth: 45, desc: 'Vibrant Portuguese Brazilian voice' },
    { id: 'bengali_m', name: 'Bengali Male', emoji: '🇧🇩', category: 'regional', type: 'South Asian', pitch: 0.95, rate: 0.9, depth: 60, desc: 'Bengali accented male voice' },
];

// Get voice by ID
function getVoiceById(id) {
    return VOICES_DB.find(v => v.id === id);
}

// Filter voices by category
function getVoicesByCategory(category) {
    if (category === 'all') return VOICES_DB;
    return VOICES_DB.filter(v => v.category === category);
}

// Search voices
function searchVoicesDB(query) {
    const q = query.toLowerCase();
    return VOICES_DB.filter(v =>
        v.name.toLowerCase().includes(q) ||
        v.type.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
    );
}
