### **Übungsanleitung: Verwendung von `setTimeout` in JavaScript**

#### **Ziel der Übung:**
In dieser Übung lernen Sie, wie Sie die Funktion `setTimeout` verwenden, um eine verzögerte Ausführung von Code in JavaScript zu realisieren. Sie erstellen eine Timer-Funktion, die eine Nachricht in die Konsole schreibt, nachdem eine bestimmte Zeit verstrichen ist. Außerdem lernen Sie, wie `setTimeout` in realen Anwendungsfällen eingesetzt werden kann, wie z.B. bei animierten Ladebalken, Popup-Meldungen oder verzögerten API-Aufrufen.

---

#### **Voraussetzungen:**
- Grundkenntnisse in HTML und JavaScript
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Grundlagen von `setTimeout`:**

`setTimeout()` ist eine eingebaute JavaScript-Funktion, die es ermöglicht, eine Funktion nach einer bestimmten Verzögerung (in Millisekunden) auszuführen. Diese Methode ist nicht blockierend, was bedeutet, dass der restliche Code normal weiter ausgeführt wird, während der Timer läuft.

---

#### **Schritte:**

1. **Vorbereitung:**
    - Erstellen Sie eine neue HTML-Datei (z.B. `setTimeout_example.html`) und eine JavaScript-Datei (z.B. `setTimeout_example.js`).

---

2. **HTML-Grundstruktur:**
    - Erstellen Sie eine einfache HTML-Datei, die den JavaScript-Code einbindet:

    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>setTimeout Beispiel</title>
    </head>
    <body>
        <h1>setTimeout Beispiel</h1>
        <p>Öffnen Sie die Konsole, um die Nachricht nach 5 Sekunden zu sehen.</p>
        
        <button id="startTimer">Timer starten</button>
        
        <script src="setTimeout_example.js" defer></script>
    </body>
    </html>
    ```

---

3. **Erstellen der `setTimeout`-Funktion:**

    - Erstellen Sie die Datei `setTimeout_example.js` mit dem folgenden Inhalt:

    ```javascript
    function startTimeout() {
      console.log('Timer gestartet - Nachricht erscheint in 5 Sekunden');
      
      // Verzögerte Ausführung der Nachricht nach 5 Sekunden
      setTimeout(function() {
        console.log('5 Sekunden sind vergangen!');
      }, 5000);
    }

    // Starten des Timers beim Klick auf den Button
    const startButton = document.getElementById('startTimer');
    startButton.addEventListener('click', startTimeout);
    ```

   **Erklärung**:
    - Die Funktion `startTimeout()` startet einen Timer, der eine Nachricht nach 5 Sekunden in die Konsole schreibt.
    - Der Button auf der Webseite löst beim Klicken den Timer aus.

---

4. **Erweiterung: Dynamische Timer-Dauer**

    - Fügen Sie eine Eingabemöglichkeit hinzu, um die Verzögerungszeit dynamisch zu bestimmen:

   Ergänzen Sie den HTML-Code um ein Eingabefeld:

    ```html
    <label for="timerDuration">Verzögerungszeit in Sekunden:</label>
    <input type="number" id="timerDuration" min="1" value="5">
    ```

   Ergänzen Sie den JavaScript-Code:

    ```javascript
    function startDynamicTimeout() {
      const duration = parseInt(document.getElementById('timerDuration').value) * 1000;  // Zeit in Millisekunden
      console.log(`Timer gestartet - Nachricht erscheint in ${duration / 1000} Sekunden`);
      
      setTimeout(function() {
        console.log(`${duration / 1000} Sekunden sind vergangen!`);
      }, duration);
    }

    startButton.addEventListener('click', startDynamicTimeout);
    ```

   **Erklärung**:
    - Der Benutzer kann jetzt die Verzögerungszeit über das Eingabefeld bestimmen. Der Timer startet mit der entsprechenden Verzögerung, sobald der Button geklickt wird.

---

5. **Erweiterte Anwendung: Countdown-Timer**

    - Implementieren Sie einen Countdown-Timer, der den Benutzer in Echtzeit über die verbleibende Zeit informiert:

   Ergänzen Sie den HTML-Code:

    ```html
    <p id="countdown">Verbleibende Zeit: 5 Sekunden</p>
    ```

   Ergänzen Sie den JavaScript-Code:

    ```javascript
    function startCountdown() {
      let duration = parseInt(document.getElementById('timerDuration').value);
      const countdownDisplay = document.getElementById('countdown');
      countdownDisplay.textContent = `Verbleibende Zeit: ${duration} Sekunden`;
      
      const interval = setInterval(function() {
        duration--;
        countdownDisplay.textContent = `Verbleibende Zeit: ${duration} Sekunden`;

        if (duration <= 0) {
          clearInterval(interval);
          console.log('Countdown abgeschlossen!');
        }
      }, 1000);
    }

    startButton.addEventListener('click', startCountdown);
    ```

   **Erklärung**:
    - Der Countdown wird jede Sekunde aktualisiert und zeigt die verbleibende Zeit auf der Seite an.
    - Sobald der Countdown abläuft, stoppt der Timer und gibt eine Nachricht in der Konsole aus.

---

6. **Testen:**
    - Öffnen Sie die Datei `setTimeout_example.html` in Ihrem Webbrowser.
    - Klicken Sie auf den Button und beobachten Sie die Ausgabe in der Konsole. Testen Sie auch das Eingabefeld für die dynamische Timer-Dauer und den Countdown.

---

#### **Reflexionsfragen:**

1. **Was passiert, wenn Code nach dem Aufruf von `startTimeout` ausgeführt wird, bevor die 5 Sekunden abgelaufen sind?**
    - **Antwort**: Der restliche JavaScript-Code wird normal ausgeführt, während der Timer im Hintergrund läuft. `setTimeout` blockiert den Code nicht; dies ist eine wesentliche Eigenschaft von JavaScript, das nicht blockierend arbeitet.

2. **Wie funktioniert der Countdown-Timer im Vergleich zum einfachen `setTimeout`?**
    - **Antwort**: Der Countdown-Timer verwendet `setInterval`, das eine Funktion in regelmäßigen Intervallen ausführt (jede Sekunde), bis die verbleibende Zeit abgelaufen ist. `setTimeout` hingegen führt die Funktion nur einmal nach der angegebenen Verzögerung aus.

3. **Welche realen Anwendungsfälle könnten Sie sich für `setTimeout` vorstellen?**
    - **Antwort**: `setTimeout` könnte in vielen Szenarien nützlich sein, z.B. bei der verzögerten Anzeige von Popups, dem automatischen Ausblenden von Benachrichtigungen, dem Starten von Animationen nach einer bestimmten Zeit oder dem Verzögern von API-Aufrufen, um die Benutzererfahrung zu verbessern.

4. **Wann würden Sie `setTimeout` gegenüber `setInterval` bevorzugen?**
    - **Antwort**: `setTimeout` wird verwendet, wenn eine Aufgabe nur einmal nach einer Verzögerung ausgeführt werden soll. `setInterval` eignet sich für wiederholte Ausführungen in regelmäßigen Abständen.

---

#### **Zusätzliche Ressourcen:**
- [MDN Web Docs: setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/setTimeout)
- [MDN Web Docs: setInterval](https://developer.mozilla.org/en-US/docs/Web/API/setInterval)

---

Diese optimierte Übungsanleitung bietet eine fundierte Einführung in die Verwendung von `setTimeout` und `setInterval`. Sie lernen, wie Sie diese Funktionen in praktischen Anwendungen einsetzen können, um den Ablauf von Ereignissen in JavaScript zu steuern und zu verzögern.