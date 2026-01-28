### **Übungsanleitung: Demonstration des blockierenden Verhaltens in JavaScript**

#### **Ziel der Übung:**
Diese Übung demonstriert das blockierende Verhalten von JavaScript und wie synchroner Code die Ausführung anderer Aufgaben im Event Loop verzögern kann. Hier wird erläutert, wie JavaScript aufgrund seiner Single-Threaded-Architektur den gesamten Ausführungsablauf blockieren kann und welche Konsequenzen dies für die Benutzerinteraktion hat.

---

#### **Voraussetzungen:**
- Grundkenntnisse in JavaScript und Asynchronität
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Grundlagen des JavaScript Event Loops:**

JavaScript verwendet einen **single-threaded** Ansatz, was bedeutet, dass es immer nur eine Aufgabe gleichzeitig ausführen kann. Der **Event Loop** sorgt dafür, dass asynchrone Aufgaben wie Timer (`setTimeout`), Netzwerk-Requests oder Benutzereingaben verarbeitet werden, nachdem der aktuelle Stapel an synchronem Code abgearbeitet wurde. Wenn jedoch eine lange synchron laufende Aufgabe, wie eine Schleife, den Hauptthread blockiert, können keine anderen Aufgaben, einschließlich Timer oder Event-Handler, ausgeführt werden, bis die Aufgabe beendet ist.

---

#### **Schritte:**

1. **Vorbereitung:**
    - Erstellen Sie eine HTML-Datei (z.B. `blocking_behavior.html`) und eine JavaScript-Datei (z.B. `blocking_behavior.js`).

2. **HTML-Grundstruktur:**
    - Erstellen Sie die HTML-Datei:

    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Blockierendes Verhalten in JavaScript</title>
    </head>
    <body>
        <h1>Blockierendes Verhalten</h1>
        <p>Öffnen Sie die Konsole, um das blockierende Verhalten zu sehen.</p>
        <script src="blocking_behavior.js" defer></script>
    </body>
    </html>
    ```

3. **JavaScript: Demonstration des blockierenden Verhaltens:**

    - In der Datei `blocking_behavior.js` erstellen Sie folgendes Skript:

    ```javascript
    console.log('Setze Timeout');

    // Setze ein Timeout, das nach 1 Sekunde eine Nachricht ausgibt
    setTimeout(function() {
      console.log('Timeout abgelaufen');
    }, 1000); // Timeout für 1 Sekunde

    // Beginne eine lange laufende Schleife, die den Thread für 3 Sekunden blockiert
    const start = Date.now();
    let i = 0;

    while (Date.now() - start < 3000) { // Blockiere für 3 Sekunden
      i++;
    }

    console.log('Lange laufende Schleife beendet');
    // Der Callback von setTimeout wird erst nach dem Beenden der Schleife aufgerufen
    ```

   **Erklärung**:
    - Das `setTimeout`-Callback wird auf 1 Sekunde gesetzt, aber die lange laufende Schleife blockiert den Hauptthread für 3 Sekunden. Erst nach dem Beenden der Schleife wird die `setTimeout`-Nachricht angezeigt, obwohl sie nur auf eine Verzögerung von 1 Sekunde eingestellt ist.

---

4. **Erweiterung: Praxisnahes Beispiel einer blockierten Webseite (Langsame Berechnungen)**

    - Ein realistischeres Beispiel ist die Simulation einer langsamen, rechenintensiven Aufgabe sein, die eine Website blockiert, bis sie abgeschlossen ist, wie z.B. das Berechnen großer Zahlen:

    ```javascript
    console.log('Start der Berechnung');

    // Simuliere eine aufwändige Berechnung, die den Hauptthread blockiert
    function intensiveTask() {
      let total = 0;
      for (let i = 0; i < 1e9; i++) { // Eine große Schleife, die einige Sekunden dauert
        total += i;
      }
      console.log('Berechnung abgeschlossen:', total);
    }

    // Setze eine asynchrone Nachricht, die nach 2 Sekunden angezeigt werden sollte
    setTimeout(function() {
      console.log('2 Sekunden sind vergangen (aber das kann verzögert sein)');
    }, 2000);

    // Starte die blockierende Berechnung
    intensiveTask();

    console.log('Der Rest des Codes läuft weiter');
    ```

   **Erklärung**:
    - Die Funktion `intensiveTask()` simuliert eine rechenintensive Aufgabe, die den Hauptthread für mehrere Sekunden blockiert. Während diese Berechnung läuft, wird der `setTimeout`-Callback für 2 Sekunden blockiert, bis die Berechnung abgeschlossen ist. Das führt dazu, dass die Nachricht "2 Sekunden sind vergangen" erst später als erwartet angezeigt wird.

---

5. **Reflexionsfragen:**

    1. **Was passiert mit dem `setTimeout` Aufruf, wenn die Schleife startet?**
        - **Antwort**: Der `setTimeout` Callback wird im Event Loop eingeplant, aber er wird nicht ausgeführt, solange die Schleife den Hauptthread blockiert. Erst nach Abschluss der Schleife wird der Callback ausgeführt.

    2. **Warum wird die `setTimeout` Nachricht verzögert, obwohl sie nur auf 1 oder 2 Sekunden eingestellt ist?**
        - **Antwort**: JavaScript ist single-threaded, sodass der Hauptthread vollständig durch den synchronen Code blockiert wird. Erst wenn die Schleife oder die Berechnung abgeschlossen ist, kann der `setTimeout` Callback ausgeführt werden.

    3. **Wie kann man blockierende Aufgaben in JavaScript vermeiden?**
        - **Antwort**: Blockierende Aufgaben können vermieden werden, indem asynchrone Techniken wie **Web Workers** (für parallele Berechnungen), **Promises**, **async/await** oder **setTimeout** verwendet werden, um den Code in kleinere, nicht blockierende Teile aufzuteilen.

    4. **Wie könnte das blockierende Verhalten die Benutzererfahrung beeinflussen?**
        - **Antwort**: Blockierende Aufgaben können dazu führen, dass die Benutzeroberfläche einfriert, keine Eingaben entgegennimmt und keine Aktualisierungen angezeigt werden, was zu einer schlechten Benutzererfahrung führt.

---

6. **Zusätzliche Optimierungen und Empfehlungen:**

    - **Web Workers für aufwändige Aufgaben**: Bei rechenintensiven Aufgaben, wie z.B. dem Berechnen großer Datenmengen oder komplexer Simulationen, können **Web Workers** verwendet werden, um den Hauptthread zu entlasten. Web Workers führen JavaScript-Code parallel zum Hauptthread aus, sodass die Webseite weiterhin interaktiv bleibt.

   Beispiel für die Verwendung eines Web Workers:

    ```javascript
    const worker = new Worker('worker.js'); // Startet einen neuen Web Worker

    worker.postMessage('Starte Berechnung');

    worker.onmessage = function(event) {
      console.log('Ergebnis der Berechnung:', event.data);
    };
    ```

   **Erklärung**: Der Web Worker führt die aufwändige Aufgabe in einer separaten Umgebung aus und sendet das Ergebnis zurück, ohne den Hauptthread zu blockieren.

---

#### **Zusätzliche Ressourcen:**
- [MDN Web Docs: setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/setTimeout)
- [MDN Web Docs: Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)
- [MDN Web Docs: JavaScript Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)

---

Diese Übungsanleitung bietet eine tiefere Einsicht in das blockierende Verhalten von JavaScript und wie synchroner Code die Benutzererfahrung beeinträchtigen kann. Sie unterstreicht die Wichtigkeit von asynchronen Techniken und deren Einsatzmöglichkeiten in modernen Web-Anwendungen.