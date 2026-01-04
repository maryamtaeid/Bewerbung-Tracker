### **Übungsanleitung: DOM-Manipulation in JavaScript**

#### **Ziel der Übung:**
In dieser Übung lernen Sie, wie Sie das **Document Object Model (DOM)** in JavaScript manipulieren können. Sie werden Elemente erstellen, deren Inhalt ändern, neue Elemente hinzufügen, bestehende Elemente entfernen und Attribute ändern. Diese Fähigkeiten sind unerlässlich, um interaktive und dynamische Webseiten zu erstellen.

---

#### **Voraussetzungen:**
- Grundkenntnisse in HTML und JavaScript
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Allgemeine Informationen zur DOM-Manipulation:**

Das **DOM (Document Object Model)** ist eine strukturierte Darstellung eines HTML-Dokuments, die es ermöglicht, mit JavaScript auf die Elemente der Webseite zuzugreifen und diese zu manipulieren. JavaScript bietet eine Vielzahl von Methoden, um den DOM dynamisch zu ändern, indem Inhalte oder Strukturen hinzugefügt, entfernt oder modifiziert werden.

Wichtige DOM-Methoden und Eigenschaften:
- **`getElementById()`**: Greift auf ein Element über seine ID zu.
- **`createElement()`**: Erstellt ein neues HTML-Element.
- **`appendChild()`**: Fügt ein Element als letztes Kind eines anderen Elements hinzu.
- **`removeChild()`**: Entfernt ein Kind-Element aus einem anderen Element.
- **`setAttribute()`**: Fügt ein neues Attribut zu einem Element hinzu oder ändert ein bestehendes.
- **`innerHTML` vs. `textContent`**: `innerHTML` ermöglicht das Einfügen von HTML-Inhalten, während `textContent` nur reinen Text setzt, ohne HTML zu parsen.

---

#### **Schritte:**

1. **Vorbereitung:**
   - Erstellen Sie einen neuen Ordner für die Übung.
   - Erstellen Sie eine neue HTML-Datei (z.B. `dom_manipulation.html`) und eine JavaScript-Datei (z.B. `dom_manipulation.js`).

---

2. **HTML-Grundstruktur:**
   - Fügen Sie in der Datei `dom_manipulation.html` das Grundgerüst einer HTML-Seite und einige Beispiel-Elemente hinzu, auf die im Laufe der Übung zugegriffen wird.

   Beispiel:
    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DOM Manipulation</title>
    </head>
    <body>
        <div id="container">
            <h1 id="title">Überschrift</h1>
            <p id="paragraph">Dies ist ein Absatz.</p>
        </div>
        <script src="dom_manipulation.js" defer></script>
    </body>
    </html>
    ```

   **Erklärung:**  
   Diese HTML-Struktur enthält ein `div`-Element mit einem Titel (`h1`) und einem Absatz (`p`), die später manipuliert werden. Die JavaScript-Datei wird mit dem `defer`-Attribut eingebunden, um sicherzustellen, dass das Skript nach dem Laden des Dokuments ausgeführt wird.

---

3. **JavaScript-Datei erstellen und einbinden:**
   - Erstellen Sie die Datei `dom_manipulation.js` und binden Sie sie wie oben gezeigt in die HTML-Datei ein.

   Beispiel:
    ```html
    <script src="dom_manipulation.js" defer></script>
    ```

---

4. **Element ändern:**
   - Selektieren Sie ein Element und ändern Sie dessen Inhalt mit `innerHTML`.

   Beispiel:
    ```javascript
    const title = document.getElementById('title');
    title.innerHTML = 'Neue Überschrift';
    ```

   **Erklärung:**  
   Mit `innerHTML` können Sie den Inhalt eines HTML-Elements ändern. Hier wird die Überschrift von "Überschrift" zu "Neue Überschrift" geändert. **Hinweis:** `innerHTML` kann HTML-Code enthalten, was Sicherheitsrisiken mit sich bringen kann (z.B. Cross-Site Scripting), wenn Benutzereingaben ungefiltert verwendet werden.

---

5. **Element hinzufügen:**
   - Erstellen Sie ein neues Element mit `createElement()` und fügen Sie es mit `appendChild()` dem DOM hinzu.

   Beispiel:
    ```javascript
    const newParagraph = document.createElement('p');
    newParagraph.textContent = 'Dies ist ein neu hinzugefügter Absatz.';
    document.getElementById('container').appendChild(newParagraph);
    ```

   **Erklärung:**  
   Mit `createElement()` wird ein neues Absatz-Element erstellt, das mit `textContent` gefüllt wird. Das neue Element wird dann mit `appendChild()` an das Ende des `div`-Containers angehängt.

---

6. **Element entfernen:**
   - Selektieren und entfernen Sie ein vorhandenes Element aus dem DOM mit `removeChild()`.

   Beispiel:
    ```javascript
    const oldParagraph = document.getElementById('paragraph');
    oldParagraph.parentNode.removeChild(oldParagraph);
    ```

   **Erklärung:**  
   `removeChild()` entfernt ein Element vom DOM. Hier wird der ursprüngliche Absatz entfernt, indem auf dessen übergeordnetes Element (`parentNode`) zugegriffen und der Absatz als Kind-Element entfernt wird.

---

7. **Attribute ändern:**
   - Ändern Sie die Attribute eines Elements mit `setAttribute()`.

   Beispiel:
    ```javascript
    title.setAttribute('style', 'color: red; font-size: 24px;');
    ```

   **Erklärung:**  
   Mit `setAttribute()` können Sie ein neues Attribut hinzufügen oder ein bestehendes ändern. Hier wird das `style`-Attribut geändert, um die Schriftfarbe und -größe der Überschrift zu ändern.

---

8. **Erweiterte Manipulation – Element vor einem anderen Element einfügen:**
   - Verwenden Sie `insertBefore()`, um ein neues Element vor einem bestehenden Element einzufügen.

   Beispiel:
    ```javascript
    const newTitle = document.createElement('h2');
    newTitle.textContent = 'Unterüberschrift';
    const container = document.getElementById('container');
    container.insertBefore(newTitle, container.firstChild);
    ```

   **Erklärung:**  
   Mit `insertBefore()` wird das neue `h2`-Element als erstes Kind-Element des Containers eingefügt, also vor den bereits existierenden Elementen.

---

9. **Kommentare hinzufügen:**
   - Fügen Sie Ihrem Code Kommentare hinzu, um die Funktionsweise der DOM-Manipulation zu erklären.

   Beispiel:
    ```javascript
    // Ändert den Text der Überschrift
    title.innerHTML = 'Neue Überschrift';
    ```

---

10. **Testen Sie den Code:**
   - Öffnen Sie die Datei `dom_manipulation.html` in Ihrem Webbrowser und überprüfen Sie, ob die DOM-Manipulationen wie erwartet durchgeführt werden. Verwenden Sie die Entwicklertools, um den DOM-Tree zu inspizieren.

---

#### **Erweiterte Manipulationen:**

1. **Klonen eines Elements:**
   - Verwenden Sie `cloneNode()` um ein Element zu kopieren und in den DOM einzufügen.

   Beispiel:
    ```javascript
    const clonedTitle = title.cloneNode(true);  // true kopiert auch alle Kind-Elemente
    document.body.appendChild(clonedTitle);
    ```

2. **Ändern mehrerer Attribute auf einmal:**
   - Verwenden Sie die `classList`-Eigenschaft, um mehrere Klassen zu einem Element hinzuzufügen oder zu entfernen.

   Beispiel:
    ```javascript
    title.classList.add('highlight', 'big-title');
    title.classList.remove('small-title');
    ```

---

#### **Reflexionsfragen:**

1. **Wie unterscheidet sich `innerHTML` von `textContent`?**
   - Überlegen Sie, wann es sicherer ist, `textContent` zu verwenden, und in welchen Fällen `innerHTML` nützlich sein kann.

2. **Welche Schritte sind erforderlich, um ein neues Element zum DOM hinzuzufügen?**
   - Denken Sie darüber nach, wie Sie mit `createElement()` und `appendChild()` ein neues Element dynamisch hinzufügen.

3. **Wie können Sie ein Element aus dem DOM entfernen?**
   - Reflektieren Sie über die Rolle von `removeChild()` und wie Sie das übergeordnete Element eines Knotenpunkts verwenden müssen.

4. **Wie ändern Sie Attribute eines Elements und warum ist das nützlich?**
   - Überlegen Sie, wie die Verwendung von `setAttribute()` oder `classList` für die dynamische Anpassung von Elementen hilfreich ist.

---

#### **Zusätzliche Ressourcen:**
- [MDN Web Docs: DOM Manipulation](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Manipulating_the_DOM)
- [MDN Web Docs: Element.setAttribute()](https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute)
- [MDN Web Docs: innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
- [MDN Web Docs: textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
