// ========== LINGUAVERSE APP ENGINE ==========
let currentUser = null;
let selectedVoice = null;
let selectedCelebrity = null;
let isRecording = false;
let recognition = null;
let translationTimeout = null;
let localHistory = JSON.parse(localStorage.getItem('lv_history') || '[]');

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initFloatingWords();
    animateAuthStats();
    initLanguageDropdowns();
    initVoicesGrid();
    initMarquee();
    initPhrasebook();
    checkAuth();
    initSpeechRecognition();
    initWaveform();
    initWordGames();
});

// ========== PARTICLES ==========
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles = [];
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * canvas.width, y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 0.5, opacity: Math.random() * 0.4 + 0.1
        });
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`; ctx.fill();
        });
        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                if (dist < 120) {
                    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.08 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5; ctx.stroke();
                }
            });
        });
        requestAnimationFrame(animate);
    }
    animate();
    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
}

// ========== AUTH ==========
function switchAuth(type) {
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    document.getElementById(type === 'signup' ? 'signupForm' : 'loginForm').classList.add('active');
}

async function handleLogin(e) {
    e.preventDefault();
    const btn = document.getElementById('loginBtn');
    btn.classList.add('loading');
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (data.success) {
            localStorage.setItem('lv_token', data.token);
            localStorage.setItem('lv_user', JSON.stringify(data.user));
            currentUser = data.user;
            showMainApp();
            showToast('Welcome back, ' + data.user.fullName + '!', 'success');
        } else {
            showToast(data.message || 'Login failed', 'error');
        }
    } catch (err) {
        // Offline mode - demo login
        currentUser = { fullName: email.split('@')[0], email, totalTranslations: 0 };
        localStorage.setItem('lv_user', JSON.stringify(currentUser));
        showMainApp();
        showToast('Logged in (offline mode)', 'info');
    }
    btn.classList.remove('loading');
}

async function handleSignup(e) {
    e.preventDefault();
    const btn = document.getElementById('signupBtn');
    btn.classList.add('loading');
    const fullName = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirm').value;
    if (password !== confirmPassword) { showToast('Passwords do not match', 'error'); btn.classList.remove('loading'); return; }
    try {
        const res = await fetch('/api/auth/signup', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fullName, email, password, confirmPassword })
        });
        const data = await res.json();
        if (data.success) {
            localStorage.setItem('lv_token', data.token);
            localStorage.setItem('lv_user', JSON.stringify(data.user));
            currentUser = data.user;
            showMainApp();
            showToast('Account created! Welcome, ' + data.user.fullName + '!', 'success');
        } else {
            showToast(data.message || 'Signup failed', 'error');
        }
    } catch (err) {
        currentUser = { fullName, email, totalTranslations: 0 };
        localStorage.setItem('lv_user', JSON.stringify(currentUser));
        showMainApp();
        showToast('Account created (offline mode)', 'info');
    }
    btn.classList.remove('loading');
}

function checkAuth() {
    const user = localStorage.getItem('lv_user');
    if (user) { currentUser = JSON.parse(user); showMainApp(); }
}

function handleLogout() {
    localStorage.removeItem('lv_token');
    localStorage.removeItem('lv_user');
    currentUser = null;
    document.getElementById('mainApp').classList.remove('active');
    document.getElementById('authPage').classList.add('active');
    showToast('Logged out successfully', 'info');
}

function showMainApp() {
    document.getElementById('authPage').classList.remove('active');
    document.getElementById('mainApp').classList.add('active');
    if (currentUser) {
        const initial = currentUser.fullName ? currentUser.fullName.charAt(0).toUpperCase() : 'U';
        document.getElementById('userInitial').textContent = initial;
        document.getElementById('dropdownName').textContent = currentUser.fullName || 'User';
        document.getElementById('dropdownEmail').textContent = currentUser.email || '';
        document.getElementById('profileAvatar').textContent = initial;
        document.getElementById('profileName').textContent = currentUser.fullName || 'User';
        document.getElementById('profileEmail').textContent = currentUser.email || '';
        document.getElementById('profileTranslations').textContent = currentUser.totalTranslations || localHistory.length;
    }
}

function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === 'password' ? 'text' : 'password';
}


function toggleUserDropdown() { document.getElementById('userDropdown').classList.toggle('active'); }
function toggleMobileMenu() { document.getElementById('navLinks').classList.toggle('active'); }

// Close dropdown on outside click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu')) document.getElementById('userDropdown')?.classList.remove('active');
});

// Password strength
document.getElementById('signupPassword')?.addEventListener('input', function () {
    const val = this.value;
    let strength = 0;
    if (val.length >= 6) strength++; if (val.length >= 10) strength++;
    if (/[A-Z]/.test(val)) strength++; if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;
    const fill = document.querySelector('.strength-fill');
    const text = document.querySelector('.strength-text');
    const pct = (strength / 5) * 100;
    fill.style.width = pct + '%';
    const colors = ['#ef4444', '#f59e0b', '#f59e0b', '#22c55e', '#22c55e'];
    const labels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    fill.style.background = colors[strength - 1] || '#ef4444';
    text.textContent = labels[strength - 1] || 'Password strength';
});

// ========== NAVIGATION ==========
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const sectionMap = {
        'home': 'homeSection', 'text-translate': 'textTranslateSection',
        'text-speech': 'textSpeechSection', 'speech-speech': 'speechSpeechSection',
        'word-games': 'wordGamesSection', 'history': 'historySection',
        'profile': 'profileSection', 'settings': 'settingsSection'
    };
    const el = document.getElementById(sectionMap[section]);
    if (el) el.classList.add('active');
    const link = document.querySelector(`.nav-link[data-section="${section}"]`);
    if (link) link.classList.add('active');
    document.getElementById('navLinks')?.classList.remove('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (section === 'history') renderHistory();
}

// ========== LANGUAGE DROPDOWNS ==========
function initLanguageDropdowns() {
    const entries = getLanguageEntries();
    const priorityLangs = ['en', 'kn', 'hi', 'ta', 'te', 'ml', 'bn', 'mr', 'gu', 'pa', 'ur', 'fr', 'es', 'de', 'ja', 'ko', 'zh', 'ar', 'ru', 'pt'];
    const selectors = ['sourceLang', 'targetLang', 'ttsSourceLang', 'ttsTargetLang', 's2sSourceLang', 's2sTargetLang', 'settingsLang'];
    selectors.forEach(id => {
        const sel = document.getElementById(id);
        if (!sel) return;
        sel.innerHTML = '';
        // Priority group
        const optGroup1 = document.createElement('optgroup');
        optGroup1.label = '⭐ Popular Languages';
        priorityLangs.forEach(code => {
            const opt = document.createElement('option');
            opt.value = code; opt.textContent = LANGUAGES[code] || code;
            optGroup1.appendChild(opt);
        });
        sel.appendChild(optGroup1);
        // All languages
        const optGroup2 = document.createElement('optgroup');
        optGroup2.label = '🌍 All Languages (1000+)';
        entries.forEach(([code, name]) => {
            if (!priorityLangs.includes(code)) {
                const opt = document.createElement('option');
                opt.value = code; opt.textContent = name;
                optGroup2.appendChild(opt);
            }
        });
        sel.appendChild(optGroup2);
    });
    // Set defaults
    const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
    setVal('sourceLang', 'en'); setVal('targetLang', 'kn');
    setVal('ttsSourceLang', 'en'); setVal('ttsTargetLang', 'kn');
    setVal('s2sSourceLang', 'en'); setVal('s2sTargetLang', 'kn');
    // S2S voice select
    const s2sVoice = document.getElementById('s2sVoiceSelect');
    if (s2sVoice) {
        s2sVoice.innerHTML = '<option value="default">Default Voice</option>';
        VOICES_DB.forEach(v => {
            const opt = document.createElement('option');
            opt.value = v.id; opt.textContent = v.emoji + ' ' + v.name;
            s2sVoice.appendChild(opt);
        });
    }
}

function setSourceLang(code) {
    document.getElementById('sourceLang').value = code;
    document.querySelectorAll('#sourceQuickLangs .quick-lang').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === code);
    });
}

function setTargetLang(code) {
    document.getElementById('targetLang').value = code;
    document.querySelectorAll('#targetQuickLangs .quick-lang').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === code);
    });
}

// ========== TRANSLATION ==========
async function translateText() {
    const text = document.getElementById('sourceText').value.trim();
    if (!text) { showToast('Please enter text to translate', 'error'); return; }
    const source = document.getElementById('sourceLang').value;
    const target = document.getElementById('targetLang').value;
    const btn = document.getElementById('translateBtn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Translating...';
    try {
        const res = await fetch('/api/translate', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, sourceLang: source, targetLang: target })
        });
        const data = await res.json();
        if (data.success) {
            document.getElementById('translatedText').textContent = data.translatedText;
            if (data.confidence) {
                const badge = document.getElementById('confidenceBadge');
                badge.style.display = 'flex';
                document.getElementById('confidenceValue').textContent = Math.round(data.confidence * 100) + '%';
            }
            addToHistory(text, data.translatedText, source, target, 'text');
            showToast('Translation complete!', 'success');
        } else {
            showToast(data.message || 'Translation failed', 'error');
        }
    } catch (err) {
        // Fallback: client-side placeholder
        document.getElementById('translatedText').textContent = `[${getLanguageName(target)}] ${text}`;
        showToast('Using offline mode', 'info');
    }
    btn.innerHTML = '<i class="fas fa-bolt"></i> Translate';
}

function handleSourceInput() {
    const text = document.getElementById('sourceText').value;
    document.getElementById('charCount').textContent = text.length;
    if (document.getElementById('autoTranslate')?.checked && text.length > 2) {
        clearTimeout(translationTimeout);
        translationTimeout = setTimeout(() => translateText(), 800);
    }
}

async function heroQuickTranslate() {
    const text = document.getElementById('heroQuickInput').value.trim();
    const target = document.getElementById('heroQuickLang').value;
    if (!text) { document.getElementById('heroQuickOutput').innerHTML = '<span class="quick-placeholder">Translation will appear here...</span>'; return; }
    clearTimeout(translationTimeout);
    translationTimeout = setTimeout(async () => {
        try {
            const res = await fetch('/api/translate', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, sourceLang: 'en', targetLang: target })
            });
            const data = await res.json();
            document.getElementById('heroQuickOutput').textContent = data.translatedText || text;
        } catch { document.getElementById('heroQuickOutput').textContent = text; }
    }, 500);
}

function swapLanguages() {
    const s = document.getElementById('sourceLang');
    const t = document.getElementById('targetLang');
    [s.value, t.value] = [t.value, s.value];
    const st = document.getElementById('sourceText');
    const tt = document.getElementById('translatedText');
    if (tt.textContent && !tt.querySelector('.placeholder-text')) {
        st.value = tt.textContent;
        tt.innerHTML = '<span class="placeholder-text">Translation will appear here...</span>';
        document.getElementById('charCount').textContent = st.value.length;
    }
}

function copyTranslation() {
    const text = document.getElementById('translatedText').textContent;
    navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!', 'success'));
}

async function pasteClipboard() {
    const text = await navigator.clipboard.readText();
    document.getElementById('sourceText').value = text;
    document.getElementById('charCount').textContent = text.length;
}

function clearSource() {
    document.getElementById('sourceText').value = '';
    document.getElementById('charCount').textContent = '0';
    document.getElementById('translatedText').innerHTML = '<span class="placeholder-text">Translation will appear here...</span>';
    document.getElementById('confidenceBadge').style.display = 'none';
}

function shareTranslation() {
    const text = document.getElementById('translatedText').textContent;
    if (navigator.share) {
        navigator.share({ title: 'LinguaVerse Translation', text });
    } else {
        navigator.clipboard.writeText(text);
        showToast('Translation copied for sharing!', 'success');
    }
}

function detectSourceLang() {
    const text = document.getElementById('sourceText').value;
    if (!text) return;
    const patterns = {
        'kn': /[\u0C80-\u0CFF]/, 'hi': /[\u0900-\u097F]/, 'ta': /[\u0B80-\u0BFF]/,
        'te': /[\u0C00-\u0C7F]/, 'ml': /[\u0D00-\u0D7F]/, 'bn': /[\u0980-\u09FF]/,
        'gu': /[\u0A80-\u0AFF]/, 'ar': /[\u0600-\u06FF]/, 'zh': /[\u4E00-\u9FFF]/,
        'ja': /[\u3040-\u309F]/, 'ko': /[\uAC00-\uD7AF]/, 'ru': /[\u0400-\u04FF]/,
        'th': /[\u0E00-\u0E7F]/
    };
    for (const [lang, pattern] of Object.entries(patterns)) {
        if (pattern.test(text)) {
            document.getElementById('sourceLang').value = lang;
            showToast('Detected: ' + getLanguageName(lang), 'success');
            return;
        }
    }
    document.getElementById('sourceLang').value = 'en';
    showToast('Detected: English', 'success');
}

// ========== TEXT TO SPEECH ==========
function speakText(elementId, lang) {
    const el = document.getElementById(elementId);
    const text = el.value || el.textContent;
    if (!text || text.includes('will appear here')) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang || 'en';
    utterance.rate = 1; utterance.pitch = 1;
    // Try to find matching voice
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang.startsWith(lang));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
}

async function translateForTTS() {
    const text = document.getElementById('ttsInputText').value.trim();
    const source = document.getElementById('ttsSourceLang').value;
    const target = document.getElementById('ttsTargetLang').value;
    if (!text) { showToast('Enter text to translate', 'error'); return; }
    try {
        const res = await fetch('/api/translate', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, sourceLang: source, targetLang: target })
        });
        const data = await res.json();
        document.getElementById('ttsTranslatedOutput').textContent = data.translatedText || text;
        addToHistory(text, data.translatedText, source, target, 'voice');
        showToast('Translated! Now pick a voice and speak.', 'success');
    } catch {
        document.getElementById('ttsTranslatedOutput').textContent = text;
        showToast('Offline translation', 'info');
    }
}

function swapTTSLangs() {
    const s = document.getElementById('ttsSourceLang');
    const t = document.getElementById('ttsTargetLang');
    [s.value, t.value] = [t.value, s.value];
}

function speakWithVoice() {
    const outputEl = document.getElementById('ttsTranslatedOutput');
    const text = outputEl.textContent;
    if (!text || text.includes('appears here')) { showToast('Translate text first!', 'error'); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = parseFloat(document.getElementById('ttsSpeed').value);
    utterance.pitch = parseFloat(document.getElementById('ttsPitch').value);
    utterance.volume = parseFloat(document.getElementById('ttsVolume').value);
    const targetLang = document.getElementById('ttsTargetLang').value;
    utterance.lang = targetLang;
    // Apply voice preset settings
    if (selectedVoice) {
        utterance.pitch *= selectedVoice.pitch;
        utterance.rate *= selectedVoice.rate;
        utterance.pitch = Math.max(0.1, Math.min(2, utterance.pitch));
        utterance.rate = Math.max(0.1, Math.min(3, utterance.rate));
    }
    // Smart voice matching: try to find a system voice that matches language + gender
    const voices = window.speechSynthesis.getVoices();
    const langVoices = voices.filter(v => v.lang.startsWith(targetLang));
    if (langVoices.length > 0 && selectedVoice) {
        const wantsMale = selectedVoice.pitch < 1.0;
        const maleNames = ['male', 'david', 'mark', 'ravi', 'hemant', 'microsoft sam', 'google male', 'man', 'masculine'];
        const femaleNames = ['female', 'zira', 'heera', 'aditi', 'google female', 'woman', 'feminine', 'susan', 'hazel'];
        const genderMatch = langVoices.find(v => {
            const name = v.name.toLowerCase();
            return wantsMale
                ? maleNames.some(n => name.includes(n))
                : femaleNames.some(n => name.includes(n));
        });
        utterance.voice = genderMatch || langVoices[wantsMale ? langVoices.length - 1 : 0];
    } else if (langVoices.length > 0) {
        utterance.voice = langVoices[0];
    }
    const viz = document.getElementById('audioVisualizer');
    viz.classList.add('active');
    utterance.onend = () => viz.classList.remove('active');
    utterance.onerror = () => viz.classList.remove('active');
    window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {
    window.speechSynthesis.cancel();
    document.getElementById('audioVisualizer')?.classList.remove('active');
}

// ========== VOICES GRID ==========
function initVoicesGrid() {
    renderVoices(VOICES_DB);
}

function renderVoices(voices) {
    const grid = document.getElementById('voicesGrid');
    if (!grid) return;
    grid.innerHTML = voices.map(v => `
        <div class="voice-card ${selectedVoice?.id === v.id ? 'active' : ''}" onclick="selectVoice('${v.id}')">
            <span class="voice-emoji">${v.emoji}</span>
            <div class="voice-info">
                <div class="voice-name">${v.name}</div>
                <div class="voice-type">${v.type}</div>
            </div>
            ${v.badge ? `<span class="voice-badge">${v.badge}</span>` : ''}
        </div>
    `).join('');
}

function selectVoice(id) {
    selectedVoice = getVoiceById(id);
    if (!selectedVoice) return;
    document.querySelectorAll('.voice-card').forEach(c => c.classList.remove('active'));
    event.currentTarget?.classList.add('active');
    const preview = document.getElementById('selectedVoicePreview');
    preview.innerHTML = `
        <div class="voice-avatar-large">${selectedVoice.emoji}</div>
        <div>
            <strong>${selectedVoice.name}</strong>
            <div style="font-size:0.75rem;color:var(--text-muted)">${selectedVoice.desc}</div>
        </div>
    `;
    renderVoices(document.querySelector('.voice-tab.active')?.textContent.includes('All') ? VOICES_DB :
        getVoicesByCategory(document.querySelector('.voice-tab.active')?.textContent.toLowerCase().includes('celeb') ? 'celebrity' :
            document.querySelector('.voice-tab.active')?.textContent.toLowerCase().includes('prof') ? 'professional' :
                document.querySelector('.voice-tab.active')?.textContent.toLowerCase().includes('char') ? 'character' :
                    document.querySelector('.voice-tab.active')?.textContent.toLowerCase().includes('region') ? 'regional' : 'all'));
    showToast(`Voice: ${selectedVoice.name}`, 'info');
}

function filterVoices(cat) {
    document.querySelectorAll('.voice-tab').forEach(t => t.classList.remove('active'));
    event.currentTarget?.classList.add('active');
    renderVoices(getVoicesByCategory(cat));
}

function searchVoices(query) {
    if (!query) { renderVoices(VOICES_DB); return; }
    renderVoices(searchVoicesDB(query));
}

// ========== WORD GAMES ==========
let quizScore = 0;
let quizStreak = 0;
let currentQuizAnswer = '';
let currentQuizAnswerDisplay = '';
let wotdIndex = 0;
let typingCorrect = 0;
let typingTimer = null;
let typingStartTime = 0;
const usedQuizIndices = new Set();
const translationCache = new Map();
let quizLoading = false;

function initWordGames() {
    nextWotd();
}

// Get cached translation or fetch from API
async function getTranslation(text, targetLang) {
    const key = `${text}|${targetLang}`;
    if (translationCache.has(key)) return translationCache.get(key);
    try {
        const res = await fetch('/api/translate', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, sourceLang: 'en', targetLang })
        });
        const data = await res.json();
        const translated = data.translatedText || text;
        translationCache.set(key, translated);
        return translated;
    } catch {
        return text;
    }
}

// Format option: show translated word + romanization/english in brackets
function formatOption(translated, english, lang) {
    const rom = typeof romanize === 'function' ? romanize(translated, lang) : null;
    if (rom && rom !== translated) {
        return `${translated} (${rom})`;
    }
    // For non-latin scripts without romanizer, show English
    const hasNonLatin = /[^\x00-\x7F]/.test(translated);
    if (hasNonLatin && translated.toLowerCase() !== english.toLowerCase()) {
        return `${translated} (${english})`;
    }
    return translated;
}

// ========= WORD OF THE DAY =========
async function nextWotd() {
    const idx = Math.floor(Math.random() * QUIZ_WORDS.length);
    const word = QUIZ_WORDS[idx];
    document.getElementById('wotdWord').textContent = word;
    // Fetch translations in parallel
    const langs = ['kn', 'hi', 'ta', 'fr', 'es', 'ja'];
    const labels = ['Kannada', 'Hindi', 'Tamil', 'French', 'Spanish', 'Japanese'];
    try {
        const translations = await Promise.all(langs.map(l => getTranslation(word, l)));
        const line1 = translations.slice(0, 3).map((t, i) => {
            const rom = typeof romanize === 'function' ? romanize(t, langs[i]) : null;
            const hint = rom && rom !== t ? ` (${rom})` : '';
            return `<strong>${labels[i]}:</strong> ${t}${hint}`;
        }).join(' &nbsp;|&nbsp; ');
        const line2 = translations.slice(3).map((t, i) => {
            return `<strong>${labels[i + 3]}:</strong> ${t}`;
        }).join(' &nbsp;|&nbsp; ');
        document.getElementById('wotdPronunciation').innerHTML = line1;
        document.getElementById('wotdMeaning').innerHTML = line2;
    } catch {
        document.getElementById('wotdPronunciation').textContent = 'Translation loading...';
    }
    document.getElementById('wotdExample').textContent = `Learn a new word every time you click "Next Word"!`;
    wotdIndex = idx;
}

function speakWotd() {
    const word = QUIZ_WORDS[wotdIndex];
    if (!word) return;
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en';
    window.speechSynthesis.speak(utterance);
}

// ========= LANGUAGE QUIZ (10,400+ questions) =========
async function startNewQuiz() {
    if (quizLoading) return;
    quizLoading = true;
    const lang = document.getElementById('quizLang').value;
    const card = document.getElementById('quizCard');

    // Reset used indices if all words have been used for this language
    if (usedQuizIndices.size >= QUIZ_WORDS.length) {
        usedQuizIndices.clear();
        showToast('🔄 All words done! Starting fresh round!', 'info');
    }

    // Pick a random unused word
    let wordIdx;
    do {
        wordIdx = Math.floor(Math.random() * QUIZ_WORDS.length);
    } while (usedQuizIndices.has(`${wordIdx}_${lang}`) && usedQuizIndices.size < QUIZ_WORDS.length);
    usedQuizIndices.add(`${wordIdx}_${lang}`);

    const word = QUIZ_WORDS[wordIdx];
    document.getElementById('quizQuestion').innerHTML = `<i class="fas fa-spinner fa-spin"></i> Translating "${word}"...`;
    document.getElementById('quizOptions').innerHTML = '';
    document.getElementById('quizFeedback').textContent = '';
    document.getElementById('quizFeedback').className = 'quiz-feedback';

    // Pick 3 random distractors (different words)
    const distractorIndices = [];
    while (distractorIndices.length < 3) {
        const r = Math.floor(Math.random() * QUIZ_WORDS.length);
        if (r !== wordIdx && !distractorIndices.includes(r)) distractorIndices.push(r);
    }

    try {
        // Translate all 4 words in parallel
        const [correct, ...wrongs] = await Promise.all([
            getTranslation(word, lang),
            ...distractorIndices.map(i => getTranslation(QUIZ_WORDS[i], lang))
        ]);

        const correctDisplay = formatOption(correct, word, lang);
        currentQuizAnswer = correctDisplay;

        const options = [
            { display: correctDisplay, isCorrect: true },
            ...wrongs.map((w, i) => ({
                display: formatOption(w, QUIZ_WORDS[distractorIndices[i]], lang),
                isCorrect: false
            }))
        ];

        // Deduplicate (if translations collide, regenerate)
        const displays = options.map(o => o.display);
        if (new Set(displays).size < 4) {
            quizLoading = false;
            return startNewQuiz();
        }

        // Shuffle
        options.sort(() => Math.random() - 0.5);

        document.getElementById('quizQuestion').innerHTML = `What is <strong>"${word}"</strong> in <strong>${getLanguageName(lang)}</strong>?`;
        const optionsDiv = document.getElementById('quizOptions');
        optionsDiv.innerHTML = options.map(opt => {
            const escaped = opt.display.replace(/'/g, "\\'").replace(/"/g, '&quot;');
            return `<button class="quiz-option" data-correct="${opt.isCorrect}" onclick="checkQuizAnswer(this)">${opt.display}</button>`;
        }).join('');

        document.getElementById('quizStartBtn').innerHTML = '<i class="fas fa-forward"></i> Next Question';
    } catch (err) {
        document.getElementById('quizQuestion').innerHTML = 'Translation error. Click Next to try again.';
    }
    quizLoading = false;
}

function checkQuizAnswer(btn) {
    const feedback = document.getElementById('quizFeedback');
    document.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
    const isCorrect = btn.dataset.correct === 'true';

    if (isCorrect) {
        btn.classList.add('correct');
        quizScore++;
        quizStreak++;
        feedback.textContent = '🎉 Correct! Great job!';
        feedback.className = 'quiz-feedback correct';
    } else {
        btn.classList.add('wrong');
        quizStreak = 0;
        feedback.textContent = `❌ Wrong! The answer is: ${currentQuizAnswer}`;
        feedback.className = 'quiz-feedback wrong';
        document.querySelectorAll('.quiz-option').forEach(b => {
            if (b.dataset.correct === 'true') b.classList.add('correct');
        });
    }
    document.getElementById('quizScore').textContent = quizScore;
    document.getElementById('quizStreak').textContent = quizStreak;
    setTimeout(() => startNewQuiz(), 2000);
}

// ========= SPEED TYPING CHALLENGE =========
async function startTypingChallenge() {
    const lang = document.getElementById('quizLang')?.value || 'kn';
    const wordIdx = Math.floor(Math.random() * QUIZ_WORDS.length);
    const word = QUIZ_WORDS[wordIdx];
    document.getElementById('typingTarget').textContent = 'Translating...';
    const target = await getTranslation(word, lang);
    const rom = typeof romanize === 'function' ? romanize(target, lang) : null;
    const hint = rom && rom !== target ? ` (${rom})` : ` (${word})`;
    document.getElementById('typingTarget').textContent = `Type: "${target}"${hint}`;
    const input = document.getElementById('typingInput');
    input.value = '';
    input.disabled = false;
    input.focus();
    input.dataset.answer = target;
    typingStartTime = Date.now();
    clearInterval(typingTimer);
    typingTimer = setInterval(() => {
        document.getElementById('typingTime').textContent = ((Date.now() - typingStartTime) / 1000).toFixed(1);
    }, 100);
}

function checkTyping() {
    const input = document.getElementById('typingInput');
    const answer = input.dataset.answer;
    if (input.value === answer) {
        clearInterval(typingTimer);
        typingCorrect++;
        document.getElementById('typingCorrect').textContent = typingCorrect;
        input.disabled = true;
        showToast(`🎯 Correct! Time: ${((Date.now() - typingStartTime) / 1000).toFixed(1)}s`, 'success');
        setTimeout(startTypingChallenge, 1500);
    }
}

// BCP-47 language codes for SpeechRecognition
const BCP47 = {
    'en': 'en-US', 'hi': 'hi-IN', 'kn': 'kn-IN', 'ta': 'ta-IN', 'te': 'te-IN', 'ml': 'ml-IN',
    'bn': 'bn-IN', 'gu': 'gu-IN', 'mr': 'mr-IN', 'pa': 'pa-IN', 'fr': 'fr-FR', 'es': 'es-ES',
    'de': 'de-DE', 'ja': 'ja-JP', 'ko': 'ko-KR', 'zh': 'zh-CN', 'ar': 'ar-SA', 'ru': 'ru-RU',
    'pt': 'pt-BR', 'it': 'it-IT', 'th': 'th-TH', 'tr': 'tr-TR', 'nl': 'nl-NL', 'sv': 'sv-SE'
};

// ========== SPEECH TO SPEECH ==========
function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.onresult = async (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        document.getElementById('s2sRecognizedText').textContent = transcript;
        document.getElementById('s2sWordCount').textContent = transcript.split(/\s+/).filter(Boolean).length;
        if (event.results[event.results.length - 1].isFinal) {
            const target = document.getElementById('s2sTargetLang').value;
            const source = document.getElementById('s2sSourceLang').value;
            try {
                const res = await fetch('/api/translate', {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ text: transcript, sourceLang: source, targetLang: target })
                });
                const data = await res.json();
                const translated = data.translatedText || transcript;
                document.getElementById('s2sTranslatedText').textContent = translated;
                addToHistory(transcript, translated, source, target, 'speech');
                autoSpeakTranslation(translated, target);
            } catch {
                document.getElementById('s2sTranslatedText').textContent = transcript;
            }
        }
    };
    // Don't stop on 'no-speech' or 'aborted' errors — only on fatal ones
    recognition.onerror = (event) => {
        if (event.error === 'no-speech' || event.error === 'aborted') return;
        console.warn('Speech error:', event.error);
        stopRecording();
    };
    recognition.onend = () => { if (isRecording) { try { recognition.start(); } catch (e) { } } };
}

// Auto-speak translated text after S2S recognition
function autoSpeakTranslation(text, lang) {
    if (!text || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang.startsWith(lang));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
}

let recordingTimer = null;
let recordingSeconds = 0;

function toggleSpeechRecognition() {
    if (isRecording) { stopRecording(); } else { startRecording(); }
}

function startRecording() {
    if (!recognition) { showToast('Speech recognition not supported in this browser', 'error'); return; }
    const langCode = document.getElementById('s2sSourceLang').value;
    recognition.lang = BCP47[langCode] || langCode;
    recognition.start();
    isRecording = true;
    document.getElementById('micRing').classList.add('recording');
    document.getElementById('micButton').innerHTML = '<i class="fas fa-stop"></i>';
    document.getElementById('micStatus').textContent = 'Listening... Speak now';
    const src = document.getElementById('s2sSourceLang').value;
    const tgt = document.getElementById('s2sTargetLang').value;
    document.getElementById('s2sLangPair').textContent = src.toUpperCase() + ' → ' + tgt.toUpperCase();
    recordingSeconds = 0;
    recordingTimer = setInterval(() => {
        recordingSeconds++;
        const m = Math.floor(recordingSeconds / 60);
        const s = recordingSeconds % 60;
        document.getElementById('s2sDuration').textContent = m + ':' + String(s).padStart(2, '0');
    }, 1000);
}

function stopRecording() {
    if (recognition) recognition.stop();
    isRecording = false;
    clearInterval(recordingTimer);
    document.getElementById('micRing').classList.remove('recording');
    document.getElementById('micButton').innerHTML = '<i class="fas fa-microphone"></i>';
    document.getElementById('micStatus').textContent = 'Tap to start speaking';
}

function swapS2SLangs() {
    const s = document.getElementById('s2sSourceLang');
    const t = document.getElementById('s2sTargetLang');
    [s.value, t.value] = [t.value, s.value];
}

function playS2STranslation() {
    const text = document.getElementById('s2sTranslatedText').textContent;
    if (!text || text.includes('will appear')) { showToast('No translation to play', 'error'); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = document.getElementById('s2sTargetLang').value;
    const voiceId = document.getElementById('s2sVoiceSelect').value;
    if (voiceId !== 'default') {
        const v = getVoiceById(voiceId);
        if (v) { utterance.pitch = v.pitch; utterance.rate = v.rate; }
    }
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang.startsWith(utterance.lang));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
}

function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { showToast('Speech recognition not supported', 'error'); return; }
    const rec = new SpeechRecognition();
    rec.lang = document.getElementById('sourceLang').value;
    rec.onresult = (e) => {
        document.getElementById('sourceText').value = e.results[0][0].transcript;
        document.getElementById('charCount').textContent = document.getElementById('sourceText').value.length;
    };
    rec.start();
    showToast('Listening...', 'info');
}

// ========== WAVEFORM ==========
function initWaveform() {
    const canvas = document.getElementById('waveformCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < canvas.width; i++) {
            const amp = isRecording ? 20 + Math.random() * 40 : 5;
            const y = canvas.height / 2 + Math.sin(i * 0.05 + Date.now() * 0.003) * amp;
            i === 0 ? ctx.moveTo(i, y) : ctx.lineTo(i, y);
        }
        ctx.stroke();
        // Second wave
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)';
        ctx.beginPath();
        for (let i = 0; i < canvas.width; i++) {
            const amp = isRecording ? 15 + Math.random() * 30 : 3;
            const y = canvas.height / 2 + Math.sin(i * 0.03 + Date.now() * 0.002 + 1) * amp;
            i === 0 ? ctx.moveTo(i, y) : ctx.lineTo(i, y);
        }
        ctx.stroke();
        requestAnimationFrame(draw);
    }
    draw();
}

// ========== MARQUEE ==========
function initMarquee() {
    const track = document.getElementById('marqueeTrack');
    if (!track) return;
    const sample = Object.entries(LANGUAGES).slice(0, 80);
    const items = sample.map(([code, name]) => `<div class="marquee-item">${name}</div>`).join('');
    track.innerHTML = items + items; // Double for seamless scroll
}

// ========== PHRASEBOOK ==========
function initPhrasebook() {
    const phrases = [
        { en: 'Hello, how are you?', kn: 'ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಿ?' },
        { en: 'Thank you very much', kn: 'ತುಂಬಾ ಧನ್ಯವಾದಗಳು' },
        { en: 'What is your name?', kn: 'ನಿಮ್ಮ ಹೆಸರೇನು?' },
        { en: 'Good morning', kn: 'ಶುಭೋದಯ' },
        { en: 'I love you', kn: 'ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ' },
        { en: 'Where is the hospital?', kn: 'ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿದೆ?' },
        { en: 'How much does it cost?', kn: 'ಇದರ ಬೆಲೆ ಎಷ್ಟು?' },
        { en: 'Please help me', kn: 'ದಯವಿಟ್ಟು ನನಗೆ ಸಹಾಯ ಮಾಡಿ' },
        { en: 'I am learning Kannada', kn: 'ನಾನು ಕನ್ನಡ ಕಲಿಯುತ್ತಿದ್ದೇನೆ' },
    ];
    const grid = document.getElementById('phrasesGrid');
    if (!grid) return;
    grid.innerHTML = phrases.map(p => `
        <div class="phrase-card" onclick="usePhrase('${p.en.replace(/'/g, "\\'")}')">
            <div class="phrase-en">${p.en}</div>
            <div class="phrase-tr">ಕನ್ನಡ: ${p.kn}</div>
        </div>
    `).join('');
}

function usePhrase(text) {
    document.getElementById('sourceText').value = text;
    document.getElementById('charCount').textContent = text.length;
    showSection('text-translate');
    translateText();
}

// ========== HISTORY ==========
function addToHistory(source, translated, srcLang, tgtLang, type) {
    const item = { sourceText: source, translatedText: translated, sourceLang: srcLang, targetLang: tgtLang, type, createdAt: new Date().toISOString() };
    localHistory.unshift(item);
    if (localHistory.length > 100) localHistory = localHistory.slice(0, 100);
    localStorage.setItem('lv_history', JSON.stringify(localHistory));
    // Try to save to server
    const token = localStorage.getItem('lv_token');
    if (token) {
        fetch('/api/user/history', {
            method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
            body: JSON.stringify(item)
        }).catch(() => { });
    }
}

function renderHistory() {
    const container = document.getElementById('historyContainer');
    if (!container) return;
    if (localHistory.length === 0) {
        container.innerHTML = `<div class="history-empty"><i class="fas fa-inbox"></i><h3>No translations yet</h3><p>Start translating to build your history</p><button class="btn-primary-sm" onclick="showSection('text-translate')">Start Translating</button></div>`;
        return;
    }
    container.innerHTML = localHistory.slice(0, 50).map(h => {
        const date = new Date(h.createdAt).toLocaleString();
        const typeIcon = h.type === 'text' ? 'fa-font' : h.type === 'speech' ? 'fa-microphone' : 'fa-volume-up';
        return `
            <div class="history-item">
                <div class="history-meta">
                    <span><i class="fas ${typeIcon}"></i> ${h.type}</span>
                    <span>${getLanguageName(h.sourceLang)} → ${getLanguageName(h.targetLang)}</span>
                    <span>${date}</span>
                </div>
                <div class="history-texts">
                    <div class="history-source">${h.sourceText?.substring(0, 80)}${h.sourceText?.length > 80 ? '...' : ''}</div>
                    <div class="history-arrow"><i class="fas fa-arrow-right"></i></div>
                    <div class="history-target">${h.translatedText?.substring(0, 80)}${h.translatedText?.length > 80 ? '...' : ''}</div>
                </div>
            </div>
        `;
    }).join('');
}

// ========== FLOATING WORDS (one by one) ==========
function initFloatingWords() {
    const container = document.getElementById('floatingWords');
    if (!container) return;
    const greetings = [
        { text: 'नमस्ते', lang: 'Hindi' },
        { text: 'ನಮಸ್ಕಾರ', lang: 'Kannada' },
        { text: 'வணக்கம்', lang: 'Tamil' },
        { text: 'నమస్కారం', lang: 'Telugu' },
        { text: 'നമസ്കാരം', lang: 'Malayalam' },
        { text: 'Bonjour', lang: 'French' },
        { text: 'こんにちは', lang: 'Japanese' },
        { text: 'مرحبا', lang: 'Arabic' },
        { text: 'Hola', lang: 'Spanish' },
        { text: '안녕하세요', lang: 'Korean' },
        { text: 'Ciao', lang: 'Italian' },
        { text: 'Olá', lang: 'Portuguese' },
        { text: 'Привет', lang: 'Russian' },
        { text: '你好', lang: 'Chinese' },
        { text: 'Hallo', lang: 'German' },
    ];
    let currentIndex = 0;

    function showNextWord() {
        const greeting = greetings[currentIndex];
        container.innerHTML = `<span class="float-word show">${greeting.text}<small class="float-lang">${greeting.lang}</small></span>`;
        currentIndex = (currentIndex + 1) % greetings.length;
    }

    showNextWord();
    setInterval(showNextWord, 2500);
}

// ========== STATS ANIMATION ==========
function animateAuthStats() {
    const targets = [
        { id: 'statLangs', end: 1000 },
        { id: 'statVoices', end: 50 },
        { id: 'statAccuracy', end: 99 }
    ];
    targets.forEach(({ id, end }) => {
        const el = document.getElementById(id);
        if (!el) return;
        let current = 0;
        const steps = 80;
        const increment = end / steps;
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) { current = end; clearInterval(timer); }
            el.textContent = Math.floor(current);
        }, 25);
    });
}

// ========== TOAST ==========
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ========== SETTINGS ==========
function setTheme(theme) {
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
    event.currentTarget?.classList.add('active');
    showToast(`Theme set to ${theme}`, 'info');
}
function updatePreferredLang() { showToast('Preferred language updated', 'success'); }

// Load voices on speech synthesis ready
if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () { window.speechSynthesis.getVoices(); };
}

