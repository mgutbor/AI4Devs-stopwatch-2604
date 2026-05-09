// ==========================================
// ELEMENTS
// ==========================================

const homeScreen = document.getElementById("home-screen");

const stopwatchScreen = document.getElementById("stopwatch-screen");
const countdownScreen = document.getElementById("countdown-screen");

const stopwatchDisplay = document.getElementById("stopwatch-display");
const countdownDisplay = document.getElementById("countdown-display");

const stopwatchStartBtn = document.getElementById("stopwatch-start");
const stopwatchClearBtn = document.getElementById("stopwatch-clear");

const countdownStartBtn = document.getElementById("countdown-start");
const countdownClearBtn = document.getElementById("countdown-clear");

const minuteInput = document.getElementById("minutes");
const secondInput = document.getElementById("seconds");
const millisecondInput = document.getElementById("milliseconds");
const microsecondInput = document.getElementById("microseconds");

// ==========================================
// NAVIGATION
// ==========================================

document.getElementById("open-stopwatch").addEventListener("click", () => {
  showScreen(stopwatchScreen);
});

document.getElementById("open-countdown").addEventListener("click", () => {
  updateCountdownDisplayFromInputs();
  showScreen(countdownScreen);
});

document.querySelectorAll("[data-back]").forEach((btn) => {
  btn.addEventListener("click", () => {
    resetTitle();
    showScreen(homeScreen);

    stopStopwatchInterval();
    stopCountdownInterval();
  });
});

function showScreen(screen) {
  homeScreen.classList.add("hidden");
  stopwatchScreen.classList.add("hidden");
  countdownScreen.classList.add("hidden");

  screen.classList.remove("hidden");
}

// ==========================================
// SHARED UTILITIES
// ==========================================

// Formats time into:
// MM:SS:MMM:MICRO
function formatTime(ms) {
  const totalMilliseconds = Math.floor(ms);

  const minutes = Math.floor(totalMilliseconds / 60000);

  const seconds = Math.floor((totalMilliseconds % 60000) / 1000);

  const milliseconds = totalMilliseconds % 1000;

  // Fake microseconds for display smoothness
  const microseconds = Math.floor((ms % 1) * 1000);

  return `
    ${String(minutes).padStart(2, "0")}:
    ${String(seconds).padStart(2, "0")}:
    ${String(milliseconds).padStart(3, "0")}:
    ${String(microseconds).padStart(3, "0")}
  `.replace(/\s/g, "");
}

function updateTitle(text) {
  document.title = text;
}

function resetTitle() {
  document.title = "Timer and Countdown";
}

// ==========================================
// STOPWATCH
// ==========================================

const stopwatch = {
  running: false,
  startTime: 0,
  elapsed: 0,
  intervalId: null,
};

function startStopwatch() {
  if (stopwatch.running) {
    // PAUSE
    stopwatch.running = false;

    stopwatch.elapsed += performance.now() - stopwatch.startTime;

    stopStopwatchInterval();

    stopwatchStartBtn.textContent = "Continue";
    stopwatchStartBtn.className = "btn btn-blue";

    return;
  }

  // START / CONTINUE

  stopwatch.running = true;

  stopwatch.startTime = performance.now();

  stopStopwatchInterval();

  stopwatch.intervalId = setInterval(() => {
    const currentElapsed =
      stopwatch.elapsed + (performance.now() - stopwatch.startTime);

    const formatted = formatTime(currentElapsed);

    stopwatchDisplay.textContent = formatted;

    updateTitle(formatted);
  }, 10);

  stopwatchStartBtn.textContent = "Pause";
  stopwatchStartBtn.className = "btn btn-green";
}

function clearStopwatch() {
  stopwatch.running = false;
  stopwatch.elapsed = 0;

  stopStopwatchInterval();

  stopwatchDisplay.textContent = "00:00:000:000";

  stopwatchStartBtn.textContent = "Start";
  stopwatchStartBtn.className = "btn btn-green";

  resetTitle();
}

function stopStopwatchInterval() {
  if (stopwatch.intervalId) {
    clearInterval(stopwatch.intervalId);
    stopwatch.intervalId = null;
  }
}

stopwatchStartBtn.addEventListener("click", startStopwatch);

stopwatchClearBtn.addEventListener("click", clearStopwatch);

// ==========================================
// COUNTDOWN
// ==========================================

const countdown = {
  running: false,
  duration: 0,
  remaining: 0,
  startTime: 0,
  intervalId: null,
};

function getCountdownInputTime() {
  const minutes = parseInt(minuteInput.value || 0);

  const seconds = parseInt(secondInput.value || 0);

  const milliseconds = parseInt(millisecondInput.value || 0);

  const microseconds = parseInt(microsecondInput.value || 0);

  return minutes * 60000 + seconds * 1000 + milliseconds + microseconds / 1000;
}

function updateCountdownDisplayFromInputs() {
  const time = getCountdownInputTime();

  countdownDisplay.textContent = formatTime(time);
}

function startCountdown() {
  // INITIAL START
  if (!countdown.running && countdown.remaining <= 0) {
    countdown.duration = getCountdownInputTime();
    countdown.remaining = countdown.duration;
  }

  if (countdown.remaining <= 0) {
    return;
  }

  // PAUSE
  if (countdown.running) {
    countdown.running = false;

    countdown.remaining -= performance.now() - countdown.startTime;

    stopCountdownInterval();

    countdownStartBtn.textContent = "Continue";
    countdownStartBtn.className = "btn btn-blue";

    return;
  }

  // START / CONTINUE

  countdown.running = true;

  countdown.startTime = performance.now();

  stopCountdownInterval();

  countdown.intervalId = setInterval(() => {
    const elapsed = performance.now() - countdown.startTime;

    const remaining = countdown.remaining - elapsed;

    if (remaining <= 0) {
      countdownDisplay.textContent = "00:00:000:000";

      countdownDisplay.classList.add("finished");

      stopCountdownInterval();

      countdown.running = false;
      countdown.remaining = 0;

      countdownStartBtn.textContent = "Start";
      countdownStartBtn.className = "btn btn-green";

      updateTitle("Finished!");

      return;
    }

    const formatted = formatTime(remaining);

    countdownDisplay.textContent = formatted;

    updateTitle(formatted);
  }, 10);

  countdownDisplay.classList.remove("finished");

  countdownStartBtn.textContent = "Pause";
  countdownStartBtn.className = "btn btn-green";
}

function clearCountdown() {
  countdown.running = false;
  countdown.remaining = 0;

  stopCountdownInterval();

  updateCountdownDisplayFromInputs();

  countdownDisplay.classList.remove("finished");

  countdownStartBtn.textContent = "Start";
  countdownStartBtn.className = "btn btn-green";

  resetTitle();
}

function stopCountdownInterval() {
  if (countdown.intervalId) {
    clearInterval(countdown.intervalId);
    countdown.intervalId = null;
  }
}

countdownStartBtn.addEventListener("click", startCountdown);

countdownClearBtn.addEventListener("click", clearCountdown);

// ==========================================
// INPUT LIVE UPDATE
// ==========================================

[minuteInput, secondInput, millisecondInput, microsecondInput].forEach(
  (input) => {
    input.addEventListener("input", () => {
      if (!countdown.running) {
        updateCountdownDisplayFromInputs();
      }
    });
  },
);

// ==========================================
// INITIALIZE
// ==========================================

resetTitle();
