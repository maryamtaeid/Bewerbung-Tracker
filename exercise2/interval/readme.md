### **Übungsanleitung: Verwendung von `setInterval` in JavaScript**

#### **Ziel der Übung:**
In dieser Übung lernen Sie, wie Sie die Funktion `setInterval` verwenden, um eine Aufgabe in regelmäßigen Zeitabständen auszuführen. Sie erstellen einen Zähler, der jede Sekunde aktualisiert wird, und stoppen den Zähler nach 10 Sekunden. Sie verstehen, wie `setInterval` und `setTimeout` zusammenarbeiten, um wiederholte Aktionen zu steuern und zu beenden.

---

#### **Voraussetzungen:**
- Grundkenntnisse in HTML und JavaScript
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Grundlagen von `setInterval`:**

`setInterval()` ist eine eingebaute JavaScript-Funktion, die es ermöglicht, eine Funktion in festgelegten Zeitintervallen wiederholt auszuführen. Diese Methode wird häufig verwendet, um zyklische Aufgaben wie Animationen, Zähler oder das Aktualisieren von Inhalten auszuführen.

---

#### **Schritte:**

1. **Vorbereitung:**
    - Erstellen Sie eine neue HTML-Datei (z.B. `setInterval_example.html`) und eine JavaScript-Datei (z.B. `setInterval_example.js`).

---

2. **HTML-Grundstruktur:**
    - Erstellen Sie eine einfache HTML-Datei, die den JavaScript-Code einbindet:

    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>setInterval Beispiel</title>
    </head>
    <body>
        <h1>setInterval Zähler</h1>
        <p id="counterDisplay">Zähler: 0</p>
        
        <button id="startButton">Zähler starten</button>
        <button id="stopButton" style="display:none;">Zähler stoppen</button>
        
        <script src="setInterval_example.js" defer></script>
    </body>
    </html>
    ```

   **Erklärung**:
    - Eine einfache Webseite mit einem Zähler (`<p>`-Element), der den aktuellen Wert des Zählers anzeigt.
    - Zwei Buttons: einer zum Starten des Zählers und einer zum manuellen Stoppen des Zählers.

---

3. **Erstellen der `setInterval`-Funktion:**

    - In der Datei `setInterval_example.js` fügen Sie den folgenden Code ein:

    ```javascript
    let counter = 0;
    let intervalId;

    const counterDisplay = document.getElementById('counterDisplay');
    const startButton = document.getElementById('startButton');
    const stopButton = document.getElementById('stopButton');

    // Startet den Zähler und aktualisiert jede Sekunde
    startButton.addEventListener('click', function() {
        intervalId = setInterval(function() {
            counter++;
            counterDisplay.textContent = `Zähler: ${counter}`;
        }, 1000);

        startButton.style.display = 'none'; // Versteckt den Start-Button
        stopButton.style.display = 'inline'; // Zeigt den Stop-Button
    });

    // Stellt den Zähler nach 10 Sekunden oder manuell mit dem Stop-Button ein
    function stopCounter() {
        clearInterval(intervalId);
        console.log('Zähler gestoppt.');
        stopButton.style.display = 'none';
    }

    stopButton.addEventListener('click', stopCounter);

    // Stoppt den Zähler automatisch nach 10 Sekunden
    setTimeout(stopCounter, 10000);
    ```

   **Erklärung**:
    - `setInterval` wird verwendet, um den Zähler jede Sekunde um 1 zu erhöhen.
    - Der `startButton` startet den Zähler und verbirgt sich nach dem Start, während der `stopButton` eingeblendet wird, um den Zähler manuell stoppen zu können.
    - `setTimeout` sorgt dafür, dass der Zähler nach 10 Sekunden automatisch gestoppt wird.
    - Die Funktion `stopCounter()` verwendet `clearInterval()`, um das Intervall zu beenden und den Zähler zu stoppen.

---

4. **Erweiterungen:**

    - **Countdown-Timer**: Sie können den Zähler so modifizieren, dass er von einem bestimmten Wert herunterzählt und bei Null stoppt.

   Beispiel:
    ```javascript
    let countdownValue = 10;
    counterDisplay.textContent = `Countdown: ${countdownValue}`;

    const countdownId = setInterval(function() {
        countdownValue--;
        counterDisplay.textContent = `Countdown: ${countdownValue}`;

        if (countdownValue <= 0) {
            clearInterval(countdownId);
            console.log('Countdown abgeschlossen!');
        }
    }, 1000);
    ```

   **Erklärung**:
    - Der Zähler zählt von 10 rückwärts herunter und stoppt bei Null. Die verbleibende Zeit wird dabei jede Sekunde aktualisiert.

---

5. **Testen:**
    - Öffnen Sie die Datei `setInterval_example.html` in Ihrem Webbrowser.
    - Klicken Sie auf den Button "Zähler starten" und beobachten Sie, wie der Zähler jede Sekunde aktualisiert wird. Nach 10 Sekunden sollte der Zähler automatisch gestoppt werden.
    - Sie können den Zähler auch manuell mit dem Button "Zähler stoppen" stoppen.

---

#### **Reflexionsfragen:**

1. **Wie ermöglicht `setInterval` wiederholte Aktionen?**
    - **Antwort**: `setInterval` führt eine Funktion in festgelegten Zeitintervallen wiederholt aus. Die Funktion läuft so lange, bis sie manuell durch `clearInterval()` gestoppt wird.

2. **Wie arbeiten `setTimeout` und `clearInterval` zusammen, um das Intervall zu stoppen?**
    - **Antwort**: `setTimeout` wird verwendet, um eine Funktion nach einer bestimmten Zeit auszuführen. In diesem Fall wird es verwendet, um nach 10 Sekunden die `clearInterval()`-Funktion aufzurufen, die das Intervall stoppt.

3. **Wie könnte diese Technik in realen Anwendungen eingesetzt werden?**
    - **Antwort**: `setInterval` kann für wiederholte Aktionen wie das Aktualisieren von Daten (z.B. Börsenkurse), das Rotieren von Inhalten auf einer Webseite (z.B. Karussellbilder), das Anzeigen von Benachrichtigungen oder das Animieren von Ladeindikatoren verwendet werden.

4. **Was ist der Unterschied zwischen `setTimeout` und `setInterval`?**
    - **Antwort**: `setTimeout` wird verwendet, um eine Funktion nach einer bestimmten Zeit **einmalig** auszuführen. `setInterval` hingegen führt eine Funktion in regelmäßigen Zeitabständen immer wieder aus, bis es durch `clearInterval()` gestoppt wird.

---

#### **Zusätzliche Ressourcen:**
- [MDN Web Docs: setInterval](https://developer.mozilla.org/en-US/docs/Web/API/setInterval)
- [MDN Web Docs: clearInterval](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/clearInterval)

---

Diese Übungsanleitung bietet eine grundlegende Einführung in die Verwendung von `setInterval` und zeigt, wie man wiederholte Aktionen in JavaScript steuern und beenden kann. Sie lernen, wie Sie `setInterval` effektiv in verschiedenen Szenarien einsetzen können, um dynamische und interaktive Anwendungen zu erstellen.