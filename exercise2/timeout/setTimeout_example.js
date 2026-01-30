const startButton = document.getElementById("startTimer");
const stopButton = document.getElementById("stopTimer");
const durationInput = document.getElementById("timerDuration");
const countdownDisplay = document.getElementById("countdown");

let timeoutId = null;
let intervalId = null;
let remaining = 0;

function clearTimers() {
  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function updateCountdownText() {
  if (remaining > 0) {
    countdownDisplay.textContent = `Verbleibende Zeit: ${remaining} Sekunden`;
  } else {
    countdownDisplay.textContent = "Verbleibende Zeit: 0 Sekunden";
  }
}

function startTimer() {
  clearTimers();

  const seconds = Number(durationInput.value);
  if (!Number.isFinite(seconds) || seconds < 1) {
    alert("Bitte eine gültige Zahl (>= 1) eingeben.");
    return;
  }

  remaining = seconds;
  updateCountdownText();

  console.log(`Timer gestartet - Nachricht erscheint in ${seconds} Sekunden`);

  intervalId = setInterval(() => {
    remaining--;
    updateCountdownText();

    if (remaining <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      console.log("Countdown abgeschlossen!");
    }
  }, 1000);

  timeoutId = setTimeout(() => {
    console.log(`${seconds} Sekunden sind vergangen!`);
    timeoutId = null;
  }, seconds * 1000);
}

function stopTimer() {
  clearTimers();
  countdownDisplay.textContent = "Verbleibende Zeit: -";
  console.log("Timer gestoppt");
}

startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);
