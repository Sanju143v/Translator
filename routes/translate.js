const express = require('express');
const router = express.Router();

// ============ MULTI-ENGINE TRANSLATION ============
// Uses multiple free translation APIs for best accuracy

// Engine 1: MyMemory (primary — generally accurate)
async function translateMyMemory(text, sourceLang, targetLang) {
    const langPair = `${sourceLang}|${targetLang}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.responseStatus === 200 && data.responseData.translatedText) {
        const translated = data.responseData.translatedText;
        // MyMemory sometimes returns the input unchanged or in ALL CAPS as an error
        if (translated.toUpperCase() === translated && translated !== text.toUpperCase() && translated.length > 5) {
            return { text: translated, confidence: 0.5, engine: 'mymemory' };
        }
        return { text: translated, confidence: data.responseData.match || 0.85, engine: 'mymemory' };
    }
    return null;
}

// Engine 2: LibreTranslate (fallback — open source)
async function translateLibre(text, sourceLang, targetLang) {
    try {
        const res = await fetch('https://libretranslate.de/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ q: text, source: sourceLang, target: targetLang, format: 'text' })
        });
        if (!res.ok) return null;
        const data = await res.json();
        if (data.translatedText) {
            return { text: data.translatedText, confidence: 0.88, engine: 'libretranslate' };
        }
    } catch { /* ignored */ }
    return null;
}

// Engine 3: Lingva (Google Translate mirror — very accurate)
async function translateLingva(text, sourceLang, targetLang) {
    try {
        const url = `https://lingva.ml/api/v1/${sourceLang}/${targetLang}/${encodeURIComponent(text)}`;
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        if (data.translation) {
            return { text: data.translation, confidence: 0.95, engine: 'lingva' };
        }
    } catch { /* ignored */ }
    return null;
}

// Main translate endpoint — tries all engines
router.post('/', async (req, res) => {
    try {
        const { text, sourceLang, targetLang } = req.body;
        if (!text || !targetLang) {
            return res.status(400).json({ success: false, message: 'Text and target language are required' });
        }

        const src = sourceLang || 'en';

        // Try multiple engines simultaneously for speed
        const results = await Promise.allSettled([
            translateMyMemory(text, src, targetLang),
            translateLingva(text, src, targetLang),
            translateLibre(text, src, targetLang)
        ]);

        // Pick the first successful result (priority order: Lingva > MyMemory > Libre)
        let best = null;
        const order = [1, 0, 2]; // lingva, mymemory, libre
        for (const idx of order) {
            const r = results[idx];
            if (r.status === 'fulfilled' && r.value && r.value.text) {
                best = r.value;
                break;
            }
        }

        if (best) {
            return res.json({
                success: true,
                translatedText: best.text,
                sourceLang: src,
                targetLang,
                confidence: best.confidence,
                engine: best.engine
            });
        }

        // Absolute fallback
        res.json({
            success: true,
            translatedText: text,
            sourceLang: src,
            targetLang,
            confidence: 0,
            warning: 'No translation engine could handle this language pair'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Translation failed: ' + error.message });
    }
});

// Detect language
router.post('/detect', async (req, res) => {
    try {
        const { text } = req.body;
        const detected = detectLanguage(text);
        res.json({ success: true, language: detected });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

function detectLanguage(text) {
    const patterns = {
        'kn': /[\u0C80-\u0CFF]/,
        'hi': /[\u0900-\u097F]/,
        'ta': /[\u0B80-\u0BFF]/,
        'te': /[\u0C00-\u0C7F]/,
        'ml': /[\u0D00-\u0D7F]/,
        'ar': /[\u0600-\u06FF]/,
        'zh': /[\u4E00-\u9FFF]/,
        'ja': /[\u3040-\u309F\u30A0-\u30FF]/,
        'ko': /[\uAC00-\uD7AF]/,
        'th': /[\u0E00-\u0E7F]/,
        'ru': /[\u0400-\u04FF]/,
        'bn': /[\u0980-\u09FF]/,
        'gu': /[\u0A80-\u0AFF]/,
        'pa': /[\u0A00-\u0A7F]/,
    };
    for (const [lang, pattern] of Object.entries(patterns)) {
        if (pattern.test(text)) return lang;
    }
    return 'en';
}

module.exports = router;
