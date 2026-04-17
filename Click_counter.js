const currentScore = document.querySelector('#currentScore');
const highScore = document.querySelector('#highScore');
const timer = document.querySelector('#timer');
const clickButton = document.querySelector('#clickButton');
const startButton = document.querySelector('#startButton');
const statusMessage = document.querySelector('#statusMessage');
const resumeButton = document.querySelector('#resumeButton');
const pauseButton = document.querySelector('#pauseButton');
const resetButton = document.querySelector('#resetButton');

let current = 0;
let high = 0;
let timeLeft = 10;
let gameRunning = false;
let intervalId = null;

/* Load High Score */
function loadGame() {
    const saved = localStorage.getItem('highScore');
    high = saved ? parseInt(saved) : 0;
    updateUI();
}

/* Update UI */
function updateUI() {
    currentScore.textContent = current;
    highScore.textContent = high;
    timer.textContent = timeLeft;

    currentScore.style.color = current > 20 ? "red" : "black";
}

function setStatus(msg) {
    statusMessage.textContent = msg;
}

/* Start Game */
function startGame() {
    current = 0;
    timeLeft = 10;
    gameRunning = true;

    clickButton.disabled = false;
    startButton.disabled = true;

    setStatus("Game started!");

    intervalId = setInterval(() => {
        timeLeft--;
        updateUI();

        if (timeLeft <= 0) endGame();
    }, 1000);
}

/* End Game */
function endGame() {
    clearInterval(intervalId);
    gameRunning = false;

    clickButton.disabled = true;
    startButton.disabled = false;

    const cps = current / 10;
    alert(`Speed: ${cps.toFixed(2)} clicks/sec`);

    if (current > high) {
        high = current;
        localStorage.setItem('highScore', high);
        setStatus("🔥 New High Score!");
    } else if (current === high) {
        setStatus("😐 Equal to High Score");
    } else {
        setStatus("Try again!");
    }

    updateUI();
}

/* Click */
function clickHandler() {
    if (!gameRunning) return;

    current++;
    updateUI();

    clickButton.style.transform = "scale(1.1)";
    setTimeout(() => {
        clickButton.style.transform = "scale(1)";
    }, 100);
}

/* Reset */
function resetHighScore() {
    localStorage.removeItem('highScore');
    high = 0;
    updateUI();
    setStatus("High score reset!");
}

/* Pause */
function pauseGame() {
    clearInterval(intervalId);
    clickButton.disabled = true;
    resumeButton.style.display = "block";
    setStatus("Paused");
}

/* Resume */
function resumeGame() {
    clickButton.disabled = false;
    resumeButton.style.display = "none";

    intervalId = setInterval(() => {
        timeLeft--;
        updateUI();

        if (timeLeft <= 0) endGame();
    }, 1000);

    setStatus("Resumed");
}

/* Events */
startButton.addEventListener('click', startGame);
clickButton.addEventListener('click', clickHandler);
resetButton.addEventListener('click', resetHighScore);
pauseButton.addEventListener('click', pauseGame);
resumeButton.addEventListener('click', resumeGame);

/* Init */
loadGame();