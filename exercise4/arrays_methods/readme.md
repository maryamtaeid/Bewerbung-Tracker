### **Übungsanleitung: Array-Methoden in JavaScript**

#### **Ziel der Übung:**
In dieser Übung lernen Sie, wie Sie mit verschiedenen Array-Methoden in JavaScript arbeiten, um Daten effizient zu manipulieren, zu filtern, zu durchsuchen und neue Arrays zu erstellen. Diese Methoden sind unerlässlich, um Arrays in JavaScript zu verarbeiten und zu transformieren.

#### **Voraussetzungen:**
- Grundkenntnisse in HTML, JavaScript und Arrays
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Allgemeine Informationen zu Array-Methoden:**
JavaScript-Arrays bieten eine Vielzahl von Methoden, die dabei helfen, Arrays zu bearbeiten, Elemente zu durchsuchen, zu filtern oder zu transformieren. Diese Methoden machen den Code präziser, lesbarer und effizienter. Hier sind einige der wichtigsten Array-Methoden:

- **`.map()`**: Erstellt ein neues Array, indem es eine Funktion auf jedes Element des ursprünglichen Arrays anwendet.
- **`.filter()`**: Erstellt ein neues Array, das nur die Elemente enthält, die eine Bedingung erfüllen.
- **`.find()`**: Gibt das erste Element zurück, das eine Bedingung erfüllt.
- **`.forEach()`**: Führt eine Funktion für jedes Element im Array aus (keine Rückgabe eines neuen Arrays).
- **`.reduce()`**: Reduziert ein Array auf einen einzigen Wert, indem eine Funktion auf jedes Element angewendet wird.

---

#### **Schritte:**

1. **Vorbereitung:**
   - Erstellen Sie einen neuen Ordner für diese Übung.
   - Erstellen Sie eine neue HTML-Datei, z.B. `array_methods.html`, und eine neue JavaScript-Datei, z.B. `array_methods.js`.

---

2. **HTML-Struktur und Einbindung der JavaScript-Datei:**
   - Fügen Sie das HTML-Grundgerüst in `array_methods.html` ein und binden Sie die externe JavaScript-Datei `array_methods.js` ein.

   Beispiel:
    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Array-Methoden in JavaScript</title>
        <script src="array_methods.js" defer></script>
    </head>
    <body>
        <h1>JavaScript Array-Methoden</h1>
    </body>
    </html>
    ```

   **Erklärung:**  
   Das `defer`-Attribut sorgt dafür, dass das Skript nach dem Laden des HTML-Dokuments ausgeführt wird.

---

3. **Verwenden der `.map()` Methode:**
   - Verwenden Sie die `.map()` Methode, um ein Array zu transformieren, indem Sie eine Funktion auf jedes Element anwenden.

   Beispiel:
    ```javascript
    const numbers = [1, 2, 3, 4, 5];
    const doubled = numbers.map(x => x * 2);
    console.log(doubled);  // Ausgabe: [2, 4, 6, 8, 10]
    ```

   **Erklärung:**  
   `.map()` erstellt ein neues Array, indem es das ursprüngliche Array durchläuft und jedes Element verdoppelt.

---

4. **Verwenden der `.filter()` Methode:**
   - Verwenden Sie die `.filter()` Methode, um nur die Elemente aus einem Array zu extrahieren, die eine bestimmte Bedingung erfüllen.

   Beispiel:
    ```javascript
    const filtered = numbers.filter(x => x > 2);
    console.log(filtered);  // Ausgabe: [3, 4, 5]
    ```

   **Erklärung:**  
   `.filter()` erstellt ein neues Array, das nur die Elemente enthält, die größer als 2 sind.

---

5. **Verwenden der `.find()` Methode:**
   - Verwenden Sie die `.find()` Methode, um das erste Element in einem Array zu finden, das eine Bedingung erfüllt.

   Beispiel:
    ```javascript
    const found = numbers.find(x => x > 2);
    console.log(found);  // Ausgabe: 3
    ```

   **Erklärung:**  
   `.find()` gibt das erste Element zurück, das größer als 2 ist. Wenn kein solches Element gefunden wird, gibt es `undefined` zurück.

---

6. **Verwenden der `.forEach()` Methode:**
   - Verwenden Sie `.forEach()`, um eine Funktion auf jedes Element eines Arrays anzuwenden, ohne ein neues Array zu erstellen.

   Beispiel:
    ```javascript
    numbers.forEach(x => console.log(x));
    // Ausgabe: 1, 2, 3, 4, 5 (jede Zahl in einer neuen Zeile)
    ```

   **Erklärung:**  
   `.forEach()` führt eine Funktion für jedes Element des Arrays aus, gibt jedoch kein neues Array zurück.

---

7. **Verwenden der `.reduce()` Methode:**
   - Verwenden Sie `.reduce()`, um das Array auf einen einzigen Wert zu reduzieren, indem Sie eine Funktion auf jedes Element anwenden.

   Beispiel:
    ```javascript
    const sum = numbers.reduce((acc, x) => acc + x, 0);
    console.log(sum);  // Ausgabe: 15
    ```

   **Erklärung:**  
   `.reduce()` summiert alle Elemente des Arrays. Der Startwert des Akkumulators ist hier 0.

---

8. **Zusätzliche Array-Methoden:**

   - **`.some()`**: Prüft, ob mindestens ein Element im Array eine Bedingung erfüllt.
    ```javascript
    const hasNegative = [-1, 2, 3, 4].some(x => x < 0);
    console.log(hasNegative);  // Ausgabe: true
    ```

   - **`.every()`**: Prüft, ob alle Elemente im Array eine Bedingung erfüllen.
    ```javascript
    const allPositive = [1, 2, 3, 4].every(x => x > 0);
    console.log(allPositive);  // Ausgabe: true
    ```

   - **`.sort()`**: Sortiert die Elemente eines Arrays.
    ```javascript
    const sorted = [3, 1, 4, 1, 5].sort();
    console.log(sorted);  // Ausgabe: [1, 1, 3, 4, 5]
    ```

---

9. **Kommentare hinzufügen:**
   - Fügen Sie Kommentare zu Ihrem Code hinzu, um die Funktionsweise jeder Methode zu erklären.

   Beispiel:
    ```javascript
    // Verdoppelt jedes Element des Arrays
    const doubled = numbers.map(x => x * 2);
    ```

---

10. **Testen Sie den Code:**
   - Öffnen Sie die Datei `array_methods.html` in Ihrem Webbrowser und überprüfen Sie die Ausgaben in der Konsole, um sicherzustellen, dass die Array-Methoden korrekt funktionieren.

---

#### **Reflexionsfragen:**

1. **Welche Array-Methoden haben Ihnen geholfen, Daten effizient zu manipulieren?**
   - Denken Sie darüber nach, wie die verschiedenen Methoden genutzt werden können, um Arrays zu transformieren und Daten zu filtern.

2. **Wie unterscheidet sich `.map()` von `.filter()`?**
   - `.map()` gibt ein neues Array zurück, in dem jedes Element transformiert wurde, während `.filter()` Elemente auf Basis einer Bedingung herausfiltert.

3. **Was macht die `.reduce()` Methode, und wann würden Sie sie verwenden?**
   - `.reduce()` reduziert ein Array auf einen einzigen Wert, indem eine Funktion auf alle Elemente angewendet wird. Diese Methode ist nützlich, wenn Sie z.B. die Summe oder das Produkt aller Array-Elemente berechnen möchten.

---

#### **Quellen:**

- [MDN: .map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [MDN: .filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [MDN: .find()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find)
- [MDN: .forEach()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
- [MDN: .reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [MDN: Array-Methoden](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#instance_methods)
