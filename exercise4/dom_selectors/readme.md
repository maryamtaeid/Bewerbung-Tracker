### **Übungsanleitung: DOM-Elemente in JavaScript selektieren und manipulieren**

#### **Ziel der Übung:**
In dieser Übung lernen Sie, wie Sie mit JavaScript auf das **Document Object Model (DOM)** zugreifen, HTML-Elemente selektieren und diese dynamisch manipulieren. Dies ist eine essentielle Fähigkeit, um Webseiten interaktiv zu gestalten und Benutzeraktionen zu verarbeiten.

---

#### **Voraussetzungen:**
- Grundkenntnisse in HTML und JavaScript
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Allgemeine Informationen über das DOM:**
Das Document Object Model (DOM) ist eine Programmierschnittstelle für HTML und XML-Dokumente. Es stellt das Dokument als Baumstruktur dar, bei dem jedes Element ein Knoten im Baum ist. JavaScript kann auf diese Knoten zugreifen und sie verändern, um Inhalte dynamisch zu ändern.

---

#### **Schritte:**

1. **Vorbereitung:**
   - Erstellen Sie einen neuen Ordner für diese Übung.
   - Erstellen Sie eine neue HTML-Datei (z.B. `dom_select.html`) und eine neue JavaScript-Datei (z.B. `dom_select.js`).

---

2. **HTML-Grundstruktur:**
   - Fügen Sie in der HTML-Datei `dom_select.html` das Grundgerüst und einige HTML-Elemente hinzu, die später mit JavaScript selektiert und manipuliert werden.

   Beispiel:
    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DOM-Selektoren</title>
    </head>
    <body>
        <h1 id="title">Hallo Welt</h1>
        <p class="text">Dies ist ein Textabsatz.</p>
        <button id="clickMe">Klick mich!</button>
        <ul>
            <li class="list-item">Item 1</li>
            <li class="list-item">Item 2</li>
            <li class="list-item">Item 3</li>
        </ul>
        <script src="dom_select.js" defer></script>
    </body>
    </html>
    ```

   **Erklärung:**
   - Diese HTML-Datei enthält verschiedene Elemente, auf die wir in den nächsten Schritten zugreifen und die wir manipulieren werden.

---

3. **JavaScript-Datei einbinden:**
   - Binden Sie die externe JavaScript-Datei `dom_select.js` in die HTML-Datei ein, um den JavaScript-Code auszuführen.

   Beispiel:
    ```html
    <script src="dom_select.js" defer></script>
    ```

   **Erklärung:**
   - Das `defer`-Attribut sorgt dafür, dass das Skript ausgeführt wird, nachdem das HTML-Dokument vollständig geladen wurde.

---

4. **Elemente mit ID selektieren und manipulieren:**
   - Verwenden Sie `document.getElementById()` um das Element mit der ID `title` zu selektieren und seinen Text zu ändern.

   Beispiel:
    ```javascript
    const title = document.getElementById('title');
    title.textContent = 'Neuer Titel';
    ```

   **Erklärung:**
   - Mit `getElementById()` greifen Sie auf ein bestimmtes Element mit einer eindeutigen ID zu und ändern den Textinhalt dieses Elements mit `textContent`.

---

5. **Elemente mit Klassenname selektieren:**
   - Verwenden Sie `document.getElementsByClassName()` um alle Elemente mit der Klasse `text` zu selektieren. Greifen Sie auf das erste Element in der Liste zu.

   Beispiel:
    ```javascript
    const paragraphs = document.getElementsByClassName('text');
    console.log(paragraphs[0].textContent); // Ausgabe des Textinhalts des ersten Absatzes
    ```

   **Erklärung:**
   - `getElementsByClassName()` gibt eine Sammlung von Elementen zurück. Der Zugriff erfolgt über Indizes wie bei Arrays.

---

6. **Elemente mit Tag-Namen selektieren:**
   - Verwenden Sie `document.getElementsByTagName()` um alle `li`-Elemente in einer Liste zu selektieren.

   Beispiel:
    ```javascript
    const listItems = document.getElementsByTagName('li');
    console.log(listItems.length); // Gibt die Anzahl der li-Elemente aus
    ```

   **Erklärung:**
   - `getElementsByTagName()` gibt eine Liste aller Elemente mit einem bestimmten Tag-Namen zurück.

---

7. **Elemente mit CSS-Selektoren selektieren:**
   - Verwenden Sie `document.querySelector()` und `document.querySelectorAll()` um Elemente basierend auf CSS-Selektoren zu selektieren.

   Beispiel:
    ```javascript
    const firstParagraph = document.querySelector('.text');
    firstParagraph.style.color = 'blue';  // Ändert die Textfarbe des ersten Absatzes
    
    const allListItems = document.querySelectorAll('.list-item');
    allListItems.forEach(item => item.style.fontWeight = 'bold');  // Setzt den Text in allen Listenelementen fett
    ```

   **Erklärung:**
   - `querySelector()` selektiert das **erste** Element, das den angegebenen CSS-Selektor erfüllt, während `querySelectorAll()` **alle** passenden Elemente als NodeList zurückgibt. Die NodeList kann mit Methoden wie `forEach()` durchlaufen werden.

---

8. **Elemente dynamisch erstellen und dem DOM hinzufügen:**
   - Erstellen Sie ein neues Element und fügen Sie es mithilfe von `appendChild()` zum DOM hinzu.

   Beispiel:
    ```javascript
    const newElement = document.createElement('p');
    newElement.textContent = 'Dies ist ein neu hinzugefügter Absatz.';
    document.body.appendChild(newElement);
    ```

   **Erklärung:**
   - Mit `createElement()` wird ein neues DOM-Element erstellt, das später mit `appendChild()` an das Dokument angehängt wird.

---

9. **Kommentare hinzufügen:**
   - Fügen Sie Kommentare zu Ihrem Code hinzu, um die Funktionsweise der DOM-Selektoren zu erklären.

   Beispiel:
    ```javascript
    // Selektiert das h1-Element mit der ID "title"
    const title = document.getElementById('title');
    ```

---

10. **Testen Sie den Code:**
   - Öffnen Sie die Datei `dom_select.html` in Ihrem Webbrowser und überprüfen Sie die Konsolenausgaben und die Änderungen im DOM, um sicherzustellen, dass die Selektoren und Manipulationen korrekt funktionieren.

---

#### **Zusätzliche DOM-Methoden:**

1. **Ändern von Attributen:**  
   Verwenden Sie `setAttribute()` um ein Attribut eines HTML-Elements zu ändern oder hinzuzufügen.

   Beispiel:
    ```javascript
    const button = document.getElementById('clickMe');
    button.setAttribute('disabled', 'true');  // Setzt das Attribut "disabled" auf den Button
    ```

2. **Event Listener hinzufügen:**  
   Verwenden Sie `addEventListener()` um Ereignisse wie Klicks zu registrieren und eine Funktion auszuführen.

   Beispiel:
    ```javascript
    button.addEventListener('click', () => {
        alert('Button wurde geklickt!');
    });
    ```

---

#### **Reflexionsfragen:**

1. **Was ist der Unterschied zwischen `getElementById()` und `querySelector()`?**
   - Denken Sie über die Anwendungsfälle nach, in denen Sie den einen Selektor dem anderen vorziehen würden.

2. **Wie selektieren und manipulieren Sie mehrere Elemente mit derselben Klasse?**
   - Reflektieren Sie darüber, wie Sie eine Sammlung von Elementen mit einer Klasse durchlaufen und manipulieren können.

3. **Warum ist es wichtig, das DOM zu verstehen, wenn Sie mit JavaScript arbeiten?**
   - Überlegen Sie, wie wichtig das Verständnis des DOM ist, um interaktive und dynamische Webanwendungen zu erstellen.

4. **Wie erstellen und fügen Sie neue DOM-Elemente dynamisch hinzu?**
   - Denken Sie darüber nach, wann es sinnvoll ist, neue Elemente zur Laufzeit hinzuzufügen.

---

#### **Zusätzliche Ressourcen:**
- [MDN Web Docs: DOM (Document Object Model)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)
- [MDN Web Docs: querySelector](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)
- [MDN Web Docs: getElementById](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById)
