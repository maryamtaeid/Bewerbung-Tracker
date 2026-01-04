### **Übungsanleitung: Event Handling in JavaScript**

#### **Ziel der Übung:**
In dieser Übung lernen Sie die Grundlagen des **Event Handlings** in JavaScript. Sie erfahren, wie Sie auf verschiedene Benutzeraktionen wie Klicks, Mausbewegungen und Eingaben in Formularfeldern reagieren können. Das Verständnis von **Events** ist entscheidend, um interaktive Webseiten zu erstellen.

---

#### **Was sind Events?**

Ein **Event** ist eine Aktion oder ein Vorkommnis, das während der Interaktion eines Benutzers mit einer Webseite stattfindet. Beispiele für Events sind:

- Ein Klick auf einen Button
- Eine Eingabe in ein Textfeld
- Das Bewegen der Maus über ein Element

In JavaScript kann auf diese Events reagiert werden, indem **Event Listener** eingerichtet werden, die auf das Eintreten bestimmter Ereignisse warten und daraufhin spezifische Funktionen ausführen.

- **Event Listener**: Ein Mechanismus in JavaScript, um auf Events zu reagieren. Ein Event Listener "lauscht" auf ein Event, und wenn das Event eintritt, wird eine Funktion ausgeführt, die mit dem Event verbunden ist.

---

#### **Voraussetzungen:**
- Grundkenntnisse in HTML und JavaScript
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Schritte:**

1. **Vorbereitung:**
   - Erstellen Sie einen neuen Ordner für die Übung und darin zwei Dateien: `event_handling.html` und `event_handling.js`.

---

2. **HTML-Struktur:**
   - Fügen Sie in der Datei `event_handling.html` die Grundstruktur einer HTML-Seite und einige interaktive Elemente hinzu, wie z.B. einen Button und ein Textfeld.

   Beispiel:
    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Event Handling</title>
    </head>
    <body>
        <button id="myButton">Klick mich!</button>
        <input type="text" id="myInput" placeholder="Schreibe etwas ...">
        <script src="event_handling.js" defer></script>
    </body>
    </html>
    ```

   **Erklärung:**
   - Diese HTML-Struktur enthält einen Button (`<button>`) und ein Textfeld (`<input>`), die später mit Events in Verbindung gebracht werden.

---

3. **JavaScript-Datei einbinden:**
   - Erstellen Sie die Datei `event_handling.js` und binden Sie diese in die HTML-Datei ein, wie oben gezeigt.

   Beispiel:
    ```html
    <script src="event_handling.js" defer></script>
    ```

   **Erklärung:**
   - Das `defer`-Attribut sorgt dafür, dass das Skript erst nach dem Laden des HTML-Dokuments ausgeführt wird, was besonders bei der Arbeit mit DOM-Elementen wichtig ist.

---

4. **Button Click Event:**
   - Verwenden Sie in `event_handling.js` die Methode `addEventListener()`, um auf den Klick eines Buttons zu reagieren.

   Beispiel:
    ```javascript
    const myButton = document.getElementById('myButton');
    myButton.addEventListener('click', function() {
      alert('Button geklickt!');
    });
    ```

   **Erklärung:**
   - Ein Event Listener wird für das **click**-Event des Buttons hinzugefügt. Wenn der Benutzer auf den Button klickt, wird eine Funktion ausgeführt, die eine Meldung (Alert) anzeigt.

---

5. **Text Input Event:**
   - Fügen Sie einen Event Listener hinzu, der auf Änderungen im Textfeld reagiert, wenn der Benutzer eine Eingabe macht.

   Beispiel:
    ```javascript
    const myInput = document.getElementById('myInput');
    myInput.addEventListener('input', function(event) {
      console.log('Benutzereingabe:', event.target.value);
    });
    ```

   **Erklärung:**
   - Hier wird das **input**-Event verwendet, das jedes Mal ausgelöst wird, wenn der Benutzer eine Eingabe in das Textfeld macht. Der aktuelle Wert des Textfelds wird in der Konsole ausgegeben.

---

6. **Mausereignisse (Mouse Events):**
   - Reagieren Sie auf Mausbewegungen mit den Events **mouseover** (wenn die Maus über ein Element bewegt wird) und **mouseout** (wenn die Maus das Element verlässt).

   Beispiel:
    ```javascript
    myButton.addEventListener('mouseover', function() {
      myButton.style.backgroundColor = 'yellow';
    });

    myButton.addEventListener('mouseout', function() {
      myButton.style.backgroundColor = '';
    });
    ```

   **Erklärung:**
   - Wenn der Benutzer den Mauszeiger über den Button bewegt, ändert sich die Hintergrundfarbe des Buttons. Sobald die Maus den Button verlässt, wird die Farbe zurückgesetzt.

---

7. **Formular Events (Submit Event):**
   - Erstellen Sie ein Formular und fangen Sie das **submit**-Event ab, bevor das Formular abgeschickt wird.

   Beispiel (HTML-Erweiterung):
    ```html
    <form id="myForm">
      <input type="text" id="name" placeholder="Name eingeben">
      <button type="submit">Absenden</button>
    </form>
    ```

   Beispiel (JavaScript):
    ```javascript
    const myForm = document.getElementById('myForm');
    myForm.addEventListener('submit', function(event) {
      event.preventDefault();  // Verhindert, dass das Formular abgesendet wird
      const name = document.getElementById('name').value;
      alert(`Formular abgesendet mit Name: ${name}`);
    });
    ```

   **Erklärung:**
   - Das **submit**-Event wird abgefangen, bevor das Formular abgeschickt wird. Mit `event.preventDefault()` wird verhindert, dass die Seite neu geladen wird. Stattdessen wird der eingegebene Name ausgegeben.

---

8. **Kommentare hinzufügen:**
   - Fügen Sie Ihrem Code Kommentare hinzu, um die Funktionsweise der Events und Event Listener zu erklären.

   Beispiel:
    ```javascript
    // Fügt einen Event Listener hinzu, der auf den Klick eines Buttons reagiert
    ```

---

9. **Testen Sie den Code:**
   - Öffnen Sie die Datei `event_handling.html` in Ihrem Webbrowser und testen Sie die Events durch Klicks, Texteingaben und Mausbewegungen. Nutzen Sie die Entwicklertools, um die Konsolenausgaben zu überprüfen.

---

#### **Reflexionsfragen:**

1. **Was ist der Unterschied zwischen `addEventListener` und der direkten Verwendung von `onclick`?**
   - **Antwort**: `addEventListener()` ermöglicht es, mehrere Listener für dasselbe Event zu registrieren und bietet mehr Flexibilität. `onclick` überschreibt vorhandene Event Handler und erlaubt nur eine einzige Funktion.

2. **Wie können Sie ein Event von einem Element entfernen?**
   - **Antwort**: Mit der Methode `removeEventListener()`. Dabei müssen Sie dieselbe Funktion übergeben, die mit `addEventListener()` registriert wurde.

3. **Wie könnten Events in einer realen Anwendung nützlich sein?**
   - **Antwort**: Events sind essenziell für die Interaktivität auf Webseiten. Sie ermöglichen es, auf Benutzeraktionen wie Klicks, Formulareingaben oder Mausbewegungen zu reagieren und dynamische Inhalte zu erstellen.

---

#### **Zusätzliche Ressourcen:**
- [MDN Web Docs: Event Handling](https://developer.mozilla.org/en-US/docs/Web/Guide/Events)
- [MDN Web Docs: addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- [MDN Web Docs: Mouse Events](https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent)

Diese Übungsanleitung vermittelt ein umfassendes Verständnis für Event Handling in JavaScript. Sie lernen, wie Sie auf verschiedene Events reagieren und dynamische Interaktionen in Ihre Webseiten integrieren.