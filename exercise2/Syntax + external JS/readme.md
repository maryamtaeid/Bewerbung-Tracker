### Ausführliche Anleitung zur 1. Übung: Syntax und Struktur in JavaScript

#### **Ziel der Übung:**
Das Ziel dieser Übung ist es, ein grundlegendes Verständnis für die Syntax und Struktur von JavaScript zu entwickeln. Die Studierenden lernen, einfache Ausgaben in der Konsole zu erstellen und mit JavaScript-Elementen auf der Webseite zu interagieren.

#### Voraussetzungen:
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

#### **Schritte:**

1. **Projekt Setup:**
   - Erstelle einen neuen Ordner für diese Übung.
   - Erstelle in diesem Ordner eine HTML-Datei mit dem Namen `index.html`.
   - Öffne die `index.html` in deinem Texteditor und füge einen Grundgerüst-HTML-Code ein.

   Beispiel:
    ```html
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Beispiel HTML Struktur</title>
        <script>
            // Dein JavaScript-Code wird hier stehen.
            console.log("Hello World");
        </script>
        <script defer src="main.js"></script>
    </head>
    <body>
    <h1 id="test">Willkommen auf meiner Webseite</h1>
    <p>Dies ist ein Absatz mit etwas Text.
        <a href="https://www.fh-joanneum.at/msd">Besuchen Sie diese Beispiel-Website</a>
    </p>
    <form >
        <select name="colorselect" id="colorselect">
            <option value="red">Rot</option>
            <option value="blue">Blau</option>
            <option value="green">Grün</option>
        </select>
    </form>
    </body>
    </html>
    ```

2. **JavaScript einbinden:**
   - Füge JavaScript in das `<script>`-Tag im `<head>`-Bereich ein, um eine erste Ausgabe zu erzeugen.

   Beispiel:
    ```javascript
    console.log("Hello World");
    ```
   
   **Erweiterung**: verlagern Sie den [JavaScript Code in eine separate Datei](external_js.md).


3. **Browser und Konsole:**
   - Speichere die Änderungen und öffne die `index.html` in deinem Webbrowser.
   - Öffne die [Entwicklertools](console.md) (F12) und navigiere zur Konsole (`Console`). Du solltest die Ausgabe `"Hello World!"` sehen.

4. **Zusätzliche Ausgaben:**
   - Erweitere deinen Code mit weiteren `console.log()`-Befehlen, um verschiedene Nachrichten anzuzeigen.

   Beispiel:
    ```javascript
    console.log("Test");
    ```

5. **Variablen und Daten manipulieren:**
   - Füge einfache Variablen in JavaScript hinzu und ändere ihre Werte.

   Beispiel:
    ```javascript
    var test = 5;
    console.log(test);
    test = "Hello";
    console.log(test);
    ```

   Du solltest die Änderungen in der Konsole sehen:
    ```
    5
    Hello
    ```

6. **Interaktivität mit der Webseite:**
   - Nutze JavaScript, um dynamische Änderungen auf der Webseite vorzunehmen. Beispielsweise kannst du auf Änderungen in einem Dropdown-Menü reagieren und die Farbe eines Textes basierend auf der Benutzerauswahl ändern.

   Beispiel:
    ```javascript
    document.getElementById("colorselect").addEventListener("change", function(e) {
        var myColor = this.value;
        console.log(myColor);
        document.getElementById("test").setAttribute("style", "color:" + myColor + ";");
    });
    ```
   
   Dies ermöglicht es, die Farbe des Textes dynamisch zu ändern, sobald der Benutzer eine andere Farbe aus dem Dropdown-Menü auswählt. Die Konsole gibt die ausgewählte Farbe aus.

---

#### **Ergebnisse und Reflexion:**

- **Was macht `console.log()`?**
  `console.log()` gibt Nachrichten und Werte in der Konsole des Browsers aus. Dies ist hilfreich, um zu sehen, was im Code passiert, und um Fehler zu diagnostizieren.

- **Wie bindet man JavaScript in HTML ein?**
  JavaScript wird entweder direkt in das `<script>`-Tag im HTML-Dokument eingefügt oder extern über eine Datei wie `main.js` eingebunden.

- **Wie erstellt man Kommentare in JavaScript?**
  Einzeilige Kommentare werden mit `//` markiert, während mehrzeilige Kommentare mit `/* ... */` erstellt werden.

Durch das Abschließen dieser Übung haben Sie ein grundlegendes Verständnis für die JavaScript-Syntax, den Umgang mit Variablen und die Manipulation von HTML-Elementen erlangt.
