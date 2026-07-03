// ============================================
// CONCEPT: Variables & State
// ============================================
let totalTime = 60;   // total seconds set by user
let timeLeft = 60;    // seconds remaining
let timer = null;     // holds the interval
let isRunning = false; // is timer running?

// ============================================
// CONCEPT: DOM Manipulation
// Get elements from HTML
// ============================================
const countDisplay = document.getElementById('count');
const statusDisplay = document.getElementById('status');
const startBtn = document.getElementById('startBtn');

// ============================================
// CONCEPT: Functions + setInterval
// setInterval runs a function every X milliseconds
// ============================================
function startTimer() {
    if (isRunning) return; // prevent double start
    if (timeLeft === 0) return; // don't start if already done

    isRunning = true;
    statusDisplay.textContent = 'Running...';
    startBtn.style.opacity = '0.5';

    // runs every 1000ms (1 second)
    timer = setInterval(function() {
        timeLeft--;                          // subtract 1 second
        countDisplay.textContent = timeLeft; // update display

        // change color as time runs out
        if (timeLeft <= 10) {
            countDisplay.style.color = '#e74c3c'; // red — almost done!
        } else {
            countDisplay.style.color = 'white';
        }

        // STOP when reaches 0
        if (timeLeft === 0) {
            clearInterval(timer);   // stop the interval
            isRunning = false;
            statusDisplay.textContent = "Time's Up! ⏰";
            startBtn.style.opacity = '1';
        }

    }, 1000); // every 1000 milliseconds = 1 second
}

// ============================================
// CONCEPT: Closure
// pauseTimer has access to timer variable
// defined outside — this is a closure!
// ============================================
function pauseTimer() {
    clearInterval(timer); // stop the interval
    isRunning = false;
    statusDisplay.textContent = 'Paused';
    startBtn.style.opacity = '1';
}

function resetTimer() {
    clearInterval(timer);           // stop interval
    isRunning = false;
    timeLeft = totalTime;           // reset to original time
    countDisplay.textContent = timeLeft;
    countDisplay.style.color = 'white';
    statusDisplay.textContent = 'Ready';
    startBtn.style.opacity = '1';
}

function setTime() {
    const input = document.getElementById('timeInput').value;
    totalTime = parseInt(input);  // convert string to number
    timeLeft = totalTime;
    clearInterval(timer);
    isRunning = false;
    countDisplay.textContent = timeLeft;
    countDisplay.style.color = 'white';
    statusDisplay.textContent = 'Ready';
    startBtn.style.opacity = '1';
}