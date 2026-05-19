const words = [
    { word: 'JAVASCRIPT', hint: 'Lenguaje de programación popular para web' },
    { word: 'COMPUTADORA', hint: 'Máquina electrónica para procesar datos' },
    { word: 'ALGORITMO', hint: 'Conjunto de pasos para resolver un problema' },
    { word: 'DESARROLLO', hint: 'Proceso de crear software' },
    { word: 'PROGRAMACION', hint: 'Arte de escribir código' },
    { word: 'INTERNET', hint: 'Red mundial de computadoras' },
    { word: 'TECNOLOGIA', hint: 'Aplicación de conocimientos científicos' },
    { word: 'SOFTWARE', hint: 'Programas que ejecutan las computadoras' },
    { word: 'DATABASE', hint: 'Almacenamiento estructurado de información' },
    { word: 'FRAMEWORK', hint: 'Herramienta para acelerar desarrollo' },
    { word: 'FUNCION', hint: 'Bloque de código reutilizable' },
    { word: 'VARIABLE', hint: 'Espacio en memoria para guardar datos' },
    { word: 'INTERFAZ', hint: 'Medio de comunicación usuario-sistema' },
    { word: 'APLICACION', hint: 'Programa diseñado para una tarea específica' },
    { word: 'SERVICIO', hint: 'Componente que proporciona funcionalidad' },
    { word: 'COMPONENTE', hint: 'Parte modular de una aplicación' },
    { word: 'DOCUMENTACION', hint: 'Información sobre cómo usar un sistema' },
    { word: 'DEPENDENCIA', hint: 'Paquete que necesita otro programa' },
    { word: 'CONFIGURACION', hint: 'Ajustes de un sistema o aplicación' },
    { word: 'IMPLEMENTACION', hint: 'Proceso de poner en marcha algo' },
    { word: 'ARQUITECTURA', hint: 'Diseño estructura de un sistema' },
    { word: 'OPTIMIZACION', hint: 'Mejora del rendimiento' },
    { word: 'SEGURIDAD', hint: 'Protección contra accesos no autorizados' },
    { word: 'INTEGRACION', hint: 'Unión de diferentes componentes' },
    { word: 'AUTOMATIZACION', hint: 'Proceso que se ejecuta sin intervención manual' }
];

let currentWord = '';
let currentHint = '';
let guessedLetters = [];
let attemptsLeft = 6;
let score = 0;
let streak = 0;
let hintUsed = false;

const wordEl = document.getElementById('word');
const hintEl = document.getElementById('hint');
const attemptsEl = document.getElementById('attempts');
const scoreEl = document.getElementById('score');
const streakEl = document.getElementById('streak');
const keyboardEl = document.getElementById('keyboard');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalWord = document.getElementById('modal-word');
const modalBtn = document.getElementById('modal-btn');
const newGameBtn = document.getElementById('new-game');
const hintBtn = document.getElementById('hint-btn');

function initGame() {
    const randomIndex = Math.floor(Math.random() * words.length);
    const selected = words[randomIndex];
    currentWord = selected.word;
    currentHint = selected.hint;
    guessedLetters = [];
    attemptsLeft = 6;
    hintUsed = false;
    hintEl.textContent = '';
    hintBtn.disabled = false;
    
    updateAttempts();
    renderWord();
    renderKeyboard();
    updateFigure();
    modal.classList.add('hidden');
}

function renderWord() {
    wordEl.innerHTML = currentWord.split('').map(letter => {
        const isGuessed = guessedLetters.includes(letter);
        return `<div class="letter ${isGuessed ? 'revealed' : 'empty'}">${isGuessed ? letter : ''}</div>`;
    }).join('');
}

function renderKeyboard() {
    const letters = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
    keyboardEl.innerHTML = letters.map(letter => {
        const isGuessed = guessedLetters.includes(letter);
        const isCorrect = currentWord.includes(letter);
        let className = 'key';
        if (isGuessed) {
            className += isCorrect ? ' correct' : ' wrong';
        }
        return `<button class="${className}" data-letter="${letter}" ${isGuessed ? 'disabled' : ''}>${letter}</button>`;
    }).join('');
    
    document.querySelectorAll('.key').forEach(btn => {
        btn.addEventListener('click', () => handleGuess(btn.dataset.letter));
    });
}

function handleGuess(letter) {
    if (guessedLetters.includes(letter) || attemptsLeft <= 0) return;
    
    guessedLetters.push(letter);
    
    if (!currentWord.includes(letter)) {
        attemptsLeft--;
        updateAttempts();
        updateFigure();
    }
    
    renderWord();
    renderKeyboard();
    checkGameStatus();
}

function updateAttempts() {
    attemptsEl.textContent = attemptsLeft;
}

function updateFigure() {
    const parts = document.querySelectorAll('.figure-part');
    const wrongGuesses = guessedLetters.filter(l => !currentWord.includes(l)).length;
    
    parts.forEach((part, index) => {
        if (index < wrongGuesses) {
            part.classList.add('visible');
        } else {
            part.classList.remove('visible');
        }
    });
}

function checkGameStatus() {
    const won = currentWord.split('').every(letter => guessedLetters.includes(letter));
    
    if (won) {
        score += 10 + (attemptsLeft * 2);
        streak++;
        showModal('¡Ganaste! 🎉', `¡Felicidades! Has adivinado la palabra.`, currentWord);
    } else if (attemptsLeft <= 0) {
        streak = 0;
        showModal('¡Perdiste! 😢', `La palabra era:`, currentWord);
    }
    
    scoreEl.textContent = score;
    streakEl.textContent = streak;
}

function showModal(title, message, word) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalWord.textContent = word;
    modal.classList.remove('hidden');
}

function useHint() {
    if (hintUsed || attemptsLeft <= 1) return;
    
    const unguessedLetters = currentWord.split('').filter(l => !guessedLetters.includes(l));
    if (unguessedLetters.length === 0) return;
    
    const randomLetter = unguessedLetters[Math.floor(Math.random() * unguessedLetters.length)];
    guessedLetters.push(randomLetter);
    attemptsLeft--;
    hintUsed = true;
    hintEl.textContent = `Pista: ${currentHint}`;
    hintBtn.disabled = true;
    
    renderWord();
    renderKeyboard();
    updateAttempts();
    checkGameStatus();
}

modalBtn.addEventListener('click', initGame);
newGameBtn.addEventListener('click', initGame);
hintBtn.addEventListener('click', useHint);

initGame();