function logWithTimestamp(message) {
  const currentTime = new Date().toISOString();
  console.log(`[${currentTime}] ${message}`);
}

const statusEl = document.getElementById("status");
const fileInput = document.getElementById("fileInput");

function setStatus(text) {
  statusEl.textContent = text;
  logWithTimestamp(text);
}

logWithTimestamp("Start der Demonstration");

setTimeout(() => {
  logWithTimestamp("Timeout abgelaufen (nach 1 Sekunde)");
}, 1000);

const start = Date.now();
let i = 0;

while (Date.now() - start < 3000) {
  i++;
}

logWithTimestamp(`Lange laufende Schleife beendet (i=${i})`);

fileInput.addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  setStatus(`Datei "${file.name}" ausgewählt. Starte Lesen...`);

  reader.onloadstart = () => {
    setStatus('Datei wird geladen...');
  };

  reader.onerror = () => {
    setStatus("Fehler beim Lesen der Datei.");
  };

  reader.onload = () => {
    setStatus("Datei vollständig geladen. Beginne mit der Verarbeitung...");

    const processStart = Date.now();
    while (Date.now() - processStart < 5000) {}

    setStatus("Verarbeitung abgeschlossen.");
  };

  reader.onloadend = () => {
    logWithTimestamp("onloadend ausgelöst");
  };

  reader.readAsText(file);
});
