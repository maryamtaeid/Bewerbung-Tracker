const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");

let value = 0;
let intervalId = null;

function updateUI() {
  progressBar.value = value;
  progressText.textContent = `${value}%`;
}

function startProgress() {
  if (intervalId !== null) return;

  intervalId = setInterval(() => {
    value += 10;
    if (value > 100) value = 100;

    updateUI();

    if (value >= 100) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

function stopProgress() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

startButton.addEventListener("click", () => {
  if (value >= 100) value = 0;
  updateUI();
  startProgress();
});

stopButton.addEventListener("click", () => {
  stopProgress();
});

updateUI();
