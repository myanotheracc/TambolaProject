// ==========================================
// 1. TAMBOLA NICKNAMES (1 to 90)
// ==========================================
const tambolaNicknames = {
    1: "Kelly's Eye", 2: "One little duck", 3: "Cup of tea", 4: "Knock at the door", 5: "Man alive",
    6: "Tom Mix", 7: "Lucky seven", 8: "Garden gate", 9: "Doctor's orders", 10: "Downing Street",
    11: "Legs eleven", 12: "One dozen", 13: "Unlucky for some", 14: "Valentine's Day", 15: "Young and keen",
    16: "Sweet sixteen", 17: "Dancing queen", 18: "Coming of age", 19: "Goodbye teens", 20: "One score",
    21: "Key of the door", 22: "Two little ducks", 23: "Thee and me", 24: "Two dozen", 25: "Duck and dive",
    26: "Pick and mix", 27: "Gateway to heaven", 28: "Over weight", 29: "Rise and shine", 30: "Dirty Gertie",
    31: "Get up and run", 32: "Buckle my shoe", 33: "All the threes", 34: "Ask for more", 35: "Jump and jive",
    36: "Three dozen", 37: "More than eleven", 38: "Christmas cake", 39: "Steps", 40: "Naughty forty",
    41: "Time for fun", 42: "Winnie the Pooh", 43: "Down on your knees", 44: "Droopy drawers", 45: "Halfway there",
    46: "Up to tricks", 47: "Four and seven", 48: "Four dozen", 49: "PC", 50: "Half a century",
    51: "Tweak of the thumb", 52: "Danny La Rue", 53: "Stuck in the tree", 54: "Clean the floor", 55: "Snakes alive",
    56: "Was she worth it", 57: "Heinz varieties", 58: "Make them wait", 59: "Brighton Line", 60: "Five dozen",
    61: "Bakers bun", 62: "Turn the screw", 63: "Tickle me", 64: "Red raw", 65: "Old age pension",
    66: "Clickety click", 67: "Stairway to heaven", 68: "Saving grace", 69: "Any way up", 70: "Three score and ten",
    71: "Bang on the drum", 72: "Six dozen", 73: "Queen bee", 74: "Candy store", 75: "Strive and strive",
    76: "Trombones", 77: "Sunset strip", 78: "Thirty-nine more", 79: "One more time", 80: "Eight and blank",
    81: "Stop and run", 82: "Straight on through", 83: "Time for tea", 84: "Seven dozen", 85: "Staying alive",
    86: "Between the sticks", 87: "Torquay in Devon", 88: "Two fat ladies", 89: "Nearly there", 90: "Top of the shop"
};

// ==========================================
// 2. REGIONAL LANGUAGE NUMBER MAPPINGS
// ==========================================
const teWords = {
    1: "ఒకటి", 2: "రెండు", 3: "మూడు", 4: "నాలుగు", 5: "ఐదు",
    6: "ఆరు", 7: "ఏడు", 8: "ఎనిమిది", 9: "తొమ్మిది", 10: "పది",
    11: "పదకొండు", 12: "పన్నెండు", 13: "పదమూడు", 14: "పద్నాలుగు", 15: "పదిహేను",
    16: "పదహారు", 17: "పదిహేడు", 18: "పద్దెనిమిది", 19: "పంతొమ్మిది", 20: "ఇరవై",
    30: "ముప్పై", 40: "నలభై", 50: "యాభై", 60: "అరవై", 70: "డెబ్బై",
    80: "ఎనభై", 90: "తొంబై"
};

function getTeluguNumber(num) {
    if (num <= 20 || num % 10 === 0) return teWords[num];
    const tens = Math.floor(num / 10) * 10;
    const units = num % 10;
    return teWords[tens] + " " + teWords[units]; 
}

const hiWords = [
    "", "एक", "दो", "तीन", "चार", "पांच", "छह", "सात", "आठ", "नौ", "दस",
    "ग्यारह", "बारह", "तेरह", "चौदह", "पंद्रह", "सोलह", "सत्रह", "अठारह", "उन्नीस", "बीस",
    "इक्कीस", "बाईस", "तेईस", "चौबीस", "पच्चीस", "छब्बीस", "सत्ताईस", "अट्ठाईस", "उनतीस", "तीस",
    "इकतीस", "बत्तीस", "तैंतीस", "चौंतीस", "पैंतीस", "छत्तीस", "सैंतीस", "अड़तीस", "उनतालीस", "चालीस",
    "इकतालीस", "बयालीस", "तैंतालीस", "चौवालीस", "पैंतालीस", "छियालीस", "सैंतालीस", "अड़तालीस", "उनचास", "पचास",
    "इक्यावन", "बावन", "तिरेपन", "चौवन", "पचपन", "छप्पन", "सत्तावन", "अट्ठावन", "उनसठ", "साठ",
    "इकसठ", "बासठ", "तिरसठ", "चौंसठ", "पैंसठ", "छियासठ", "सड़सठ", "अड़सठ", "उनहत्तर", "सत्तर",
    "इकहत्तर", "बहत्तर", "तिहत्तर", "चौहत्तर", "पचहत्तर", "छिहत्तर", "सतहत्तर", "अठहत्तर", "उनासी", "अस्सी",
    "इक्यासी", "बयासी", "तिरासी", "चौरासी", "पचासी", "छियासी", "सत्तासी", "अट्ठासी", "नवासी", "नब्बे"
];

// ==========================================
// 3. STATE VARIABLES
// ==========================================
let numbersAvailable = Array.from({ length: 90 }, (_, i) => i + 1);
let numbersCalled = [];
let autoMode = false;
let autoTimeout = null;
let soundEnabled = true;
let isGameOver = false;
let voices = [];

// ==========================================
// 4. DOM ELEMENTS
// ==========================================
const boardEl = document.getElementById('board');
const currentNumberEl = document.getElementById('currentNumber');
const nicknameEl = document.getElementById('nicknameDisplay');
const calledCountEl = document.getElementById('calledCount');
const remainingCountEl = document.getElementById('remainingCount');

const btnNext = document.getElementById('btnNext');
const btnAuto = document.getElementById('btnAuto');
const btnReset = document.getElementById('btnReset');
const langSelect = document.getElementById('language');
const speedSelect = document.getElementById('speed');
const soundToggle = document.getElementById('soundToggle');
const themeToggle = document.getElementById('themeToggle');

// ==========================================
// 5. INITIALIZATION & VOICE LOADING
// ==========================================
function initBoard() {
    boardEl.innerHTML = '';
    for (let i = 1; i <= 90; i++) {
        const cell = document.createElement('div');
        cell.classList.add('board-cell');
        cell.id = `cell-${i}`;
        cell.innerText = i;
        boardEl.appendChild(cell);
    }
}

function populateVoices() {
    voices = window.speechSynthesis.getVoices();
}
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = populateVoices;
}

// ==========================================
// 6. GAME LOGIC
// ==========================================
function generateNextNumber() {
    if (numbersAvailable.length === 0 || isGameOver) {
        endGame();
        return;
    }

    const randomIndex = Math.floor(Math.random() * numbersAvailable.length);
    const num = numbersAvailable.splice(randomIndex, 1)[0];
    numbersCalled.push(num);

    updateUI(num);
    speakNumber(num);
}

function updateUI(num) {
    currentNumberEl.style.animation = 'none';
    currentNumberEl.offsetHeight; 
    currentNumberEl.style.animation = 'popIn 0.3s ease-out';
    
    currentNumberEl.innerText = num;
    nicknameEl.innerText = tambolaNicknames[num] || "";

    calledCountEl.innerText = numbersCalled.length;
    remainingCountEl.innerText = numbersAvailable.length;

    document.querySelectorAll('.board-cell').forEach(cell => cell.classList.remove('last-called'));

    const cell = document.getElementById(`cell-${num}`);
    cell.classList.add('called', 'last-called');
}

function resetGame() {
    clearTimeout(autoTimeout);
    window.speechSynthesis.cancel();
    
    numbersAvailable = Array.from({ length: 90 }, (_, i) => i + 1);
    numbersCalled = [];
    autoMode = false;
    isGameOver = false;

    currentNumberEl.innerText = '--';
    nicknameEl.innerText = 'Ready to play!';
    calledCountEl.innerText = '0';
    remainingCountEl.innerText = '90';
    
    btnAuto.innerText = "Start Auto";
    btnAuto.classList.replace('danger-btn', 'secondary-btn');
    btnNext.disabled = false;
    
    const ctx = document.getElementById('confetti').getContext('2d');
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confettiParticles = [];

    initBoard();
}

function endGame() {
    isGameOver = true;
    autoMode = false;
    btnAuto.innerText = "Start Auto";
    btnNext.disabled = true;
    
    const lang = langSelect.value;
    let endText = "Game Over! All numbers completed.";
    
    if (lang === 'te') endText = "ఆట ముగిసింది!";
    if (lang === 'hi') endText = "खेल समाप्त हो गया!";

    nicknameEl.innerText = endText;
    
    if (soundEnabled) {
        let utterance = new SpeechSynthesisUtterance(endText);
        setVoiceAndLang(utterance, lang);
        window.speechSynthesis.speak(utterance);
    }
    
    startConfetti();
}

// ==========================================
// 7. SPEECH SYNTHESIS NATIVE LOGIC
// ==========================================
function getTargetVoice(langCode) {
    if (voices.length === 0) populateVoices();
    
    let preferred = voices.find(v => v.lang.startsWith(langCode));
    
    return preferred; // Returns undefined if the voice is missing from the OS
}

function setVoiceAndLang(utterance, langCode) {
    const voice = getTargetVoice(langCode);
    
    if (voice) {
        utterance.voice = voice;
    } else if (langCode !== 'en') {
        // Warning to the developer/user if the OS is missing the language pack
        console.warn(`CRITICAL: The ${langCode} voice is not installed on this device/browser.`);
        alert(`Your device does not have the ${langCode === 'te' ? 'Telugu' : 'Hindi'} language voice installed. Please install it in your device settings for audio to work.`);
    }
    
    if(langCode === 'te') utterance.lang = 'te-IN';
    else if(langCode === 'hi') utterance.lang = 'hi-IN';
    else utterance.lang = 'en-IN';
}

function speakNumber(num) {
    if (isGameOver) return;
    
    const lang = langSelect.value;
    let textToSpeak = "";

    if (lang === 'en') {
        textToSpeak = `Number ${num}. ${tambolaNicknames[num]}`;
    } else if (lang === 'te') {
        textToSpeak = `సంఖ్య ${num}. ${getTeluguNumber(num)}`;
    } else if (lang === 'hi') {
        textToSpeak = `संख्या ${num}. ${hiWords[num]}`;
    }

    if (!soundEnabled) {
        handleAutoNext();
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    setVoiceAndLang(utterance, lang);

    // Audio tuning for clarity
    if (lang === 'te') {
        utterance.rate = 0.8;  
        utterance.pitch = 0.9; 
    } else if (lang === 'hi') {
        utterance.rate = 0.85; 
        utterance.pitch = 0.95;
    } else {
        utterance.rate = 0.9;  
        utterance.pitch = 1.0; 
    }

    utterance.onend = () => {
        handleAutoNext();
    };

    utterance.onerror = () => { 
        handleAutoNext(); 
    };

    window.speechSynthesis.speak(utterance);
}

function handleAutoNext() {
    if (autoMode && !isGameOver) {
        const delay = parseInt(speedSelect.value) * 1000;
        clearTimeout(autoTimeout);
        autoTimeout = setTimeout(generateNextNumber, delay);
    }
}

function toggleAutoMode() {
    if (isGameOver) return;
    
    autoMode = !autoMode;
    if (autoMode) {
        btnAuto.innerText = "Stop Auto";
        btnAuto.classList.replace('secondary-btn', 'danger-btn');
        btnNext.disabled = true;
        generateNextNumber();
    } else {
        btnAuto.innerText = "Start Auto";
        btnAuto.classList.replace('danger-btn', 'secondary-btn');
        btnNext.disabled = false;
        clearTimeout(autoTimeout);
    }
}

// ==========================================
// 8. EVENT LISTENERS
// ==========================================
btnNext.addEventListener('click', () => {
    if(autoMode) toggleAutoMode(); 
    generateNextNumber();
});

btnAuto.addEventListener('click', toggleAutoMode);
btnReset.addEventListener('click', resetGame);

soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.innerText = soundEnabled ? '🔊' : '🔇';
    soundToggle.classList.toggle('active', soundEnabled);
    if (!soundEnabled) window.speechSynthesis.cancel();
});

themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeToggle.innerText = isDark ? '🌙' : '☀️';
});

// ==========================================
// 9. LIGHTWEIGHT CONFETTI ANIMATION
// ==========================================
let confettiParticles = [];
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let animId;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);

function startConfetti() {
    resizeCanvas();
    const colors = ['#0984e3', '#00b894', '#fdcb6e', '#d63031', '#6c5ce7'];
    
    for (let i = 0; i < 150; i++) {
        confettiParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            dx: Math.random() * 4 - 2,
            dy: Math.random() * 3 + 3,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
    animateConfetti();
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activeParticles = 0;

    confettiParticles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        
        p.x += Math.sin(p.y * 0.05);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.y < canvas.height) activeParticles++;
    });

    if (activeParticles > 0) {
        animId = requestAnimationFrame(animateConfetti);
    } else {
        confettiParticles = [];
    }
}

// Init App on load
initBoard();
populateVoices();