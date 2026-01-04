let counter = 0;
let intervalId = null;
let timeoutId = null;

const counterDisplay = document.getElementById("counterDisplay");
const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");

function updateDisplay() {
  counterDisplay.textContent = `Zähler: ${counter}`;
}

function stopCounter() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }

  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }

  console.log("Zähler gestoppt.");
  stopButton.style.display = "none";
  startButton.style.display = "inline";
}

function startCounter() {
  if (intervalId !== null) return;

  counter = 0;
  updateDisplay();

  intervalId = setInterval(() => {
    counter++;
    updateDisplay();
  }, 1000);

  timeoutId = setTimeout(() => {
    stopCounter();
  }, 10000);

  startButton.style.display = "none";
  stopButton.style.display = "inline";
}

startButton.addEventListener("click", startCounter);
stopButton.addEventListener("click", stopCounter);
