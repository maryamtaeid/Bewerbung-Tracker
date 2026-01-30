### **Übungsanleitung: Variablen und Datentypen in JavaScript**

#### **Ziel der Übung:**
Diese Übung zielt darauf ab, ein grundlegendes Verständnis für die Verwendung von Variablen und Datentypen in JavaScript zu entwickeln. Es wird gezeigt, wie Variablen deklariert, Werte zugewiesen und mit verschiedenen Datentypen gearbeitet wird. Außerdem wird der Unterschied zwischen `let`, `const`, und `var` erklärt.

---

#### **Voraussetzungen:**
- Grundkenntnisse in HTML und JavaScript
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Schritte:**

1. **Vorbereitung:**
   - Erstellen Sie, falls noch nicht vorhanden, einen Ordner für JavaScript-Übungen.
   - Erstellen Sie eine neue HTML-Datei, z.B. `variables_and_datatypes.html`.

2. **HTML-Grundgerüst und `<script>`-Tag:**
   - Fügen Sie das HTML-Grundgerüst ein und erstellen Sie ein `<script>`-Tag, in dem der JavaScript-Code geschrieben wird.

   Beispiel:
    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Variablen und Datentypen</title>
    </head>
    <body>
        <h1>JavaScript Variablen und Datentypen</h1>
        <script>
            // JavaScript Code hier
        </script>
    </body>
    </html>
    ```

---

3. **Variable Deklaration:**
   - Deklarieren Sie eine Variable mit dem Schlüsselwort `let` und weisen Sie ihr einen Wert zu. Dies ist der häufigste Weg, um veränderbare Variablen in modernen JavaScript-Versionen zu erstellen.

   Beispiel:
    ```javascript
    let name = "John";
    ```

---

4. **Ausgabe der Variable:**
   - Verwenden Sie `console.log()`, um den Wert der Variablen in der Konsole auszugeben.

   Beispiel:
    ```javascript
    console.log(name);  // Ausgabe: John
    ```

---

5. **Arbeiten mit verschiedenen Datentypen:**
   - Erstellen Sie Variablen für verschiedene Datentypen wie `Number`, `Boolean`, `String`, `Array`, und `Object`.

   Beispiel:
    ```javascript
    let age = 25;              // Number
    let isStudent = true;      // Boolean
    let courses = ["Math", "Science"];  // Array
    let person = {firstName: "John", lastName: "Doe"};  // Object
    ```

---

6. **Ausgabe der Datentypen und Werte:**
   - Verwenden Sie `console.log()` in Kombination mit `typeof`, um sowohl den Wert als auch den Datentyp jeder Variablen auszugeben.

   Beispiel:
    ```javascript
    console.log(age, typeof age);  // Ausgabe: 25 'number'
    console.log(isStudent, typeof isStudent);  // Ausgabe: true 'boolean'
    console.log(courses, typeof courses);  // Ausgabe: ["Math", "Science"] 'object'
    console.log(person, typeof person);  // Ausgabe: {firstName: "John", lastName: "Doe"} 'object'
    ```

---

7. **Wertänderung:**
   - Ändern Sie den Wert einer bereits deklarierten Variablen und beobachten Sie das Verhalten in der Konsole.

   Beispiel:
    ```javascript
    name = "Doe";
    console.log(name);  // Ausgabe: Doe
    ```

---

8. **Konstanten mit `const`:**
   - Erstellen Sie eine Konstante mit `const`. Der Wert einer Konstanten kann nach der Initialisierung nicht mehr geändert werden.

   Beispiel:
    ```javascript
    const pi = 3.14159;
    console.log(pi);  // Ausgabe: 3.14159
    ```

---

9. **Kommentare hinzufügen:**
   - Kommentieren Sie den Code, um zu erklären, was jede Codezeile tut. Dies erleichtert das Verständnis und die Wartung des Codes.

   Beispiel:
    ```javascript
    // Deklarieren und initialisieren einer String-Variable
    let name = "John";
    
    // Ausgabe der Variable in der Konsole
    console.log(name);
    ```

---

10. **Testen im Browser:**
   - Öffnen Sie die HTML-Datei im Webbrowser und öffnen Sie die Entwicklertools (`F12`). Die Konsole sollte alle Ausgaben korrekt anzeigen.

---

#### **Reflexionsfragen:**

1. **Was ist der Unterschied zwischen `let`, `const` und `var`?**
   - **`let`**: Erstellt eine Block-spezifische Variable, die nur innerhalb des aktuellen Blocks gültig ist. Der Wert kann verändert werden.
   - **`const`**: Erstellt eine Konstante, deren Wert nach der Initialisierung nicht mehr verändert werden kann. Auch diese ist Block-spezifisch.
   - **`var`**: Erstellt eine Variable mit einer Funktion oder globalen Gültigkeit, abhängig davon, wo sie deklariert wird. Diese wird in modernen JavaScript-Versionen seltener verwendet, da `let` und `const` sicherere Alternativen sind.

2. **Wie lässt sich der Datentyp einer Variable in JavaScript herausfinden?**
   - Der Operator `typeof` gibt den Datentyp einer Variablen zurück.

3. **Wie ändert man den Wert einer bereits deklarierten Variable?**
   - Um den Wert einer `let`-Variable zu ändern, weisen Sie einfach einen neuen Wert zu. Eine `const`-Variable kann nach der Deklaration nicht mehr verändert werden.

---

#### **Quellen:**

- [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let?retiredLocale=de)
- [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const?retiredLocale=de)
- [var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var?retiredLocale=de)

---

Nach Abschluss dieser Übung sollten Sie ein solides Verständnis für Variablen und Datentypen in JavaScript haben, wissen, wie man diese deklariert und verwendet, und verstehen, wie sich die verschiedenen Schlüsselwörter `let`, `const` und `var` unterscheiden.