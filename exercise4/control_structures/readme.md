### **Übungsanleitung: Kontrollstrukturen in JavaScript**

#### **Ziel der Übung:**
Das Ziel dieser Übung ist es, ein grundlegendes Verständnis für die verschiedenen Kontrollstrukturen in JavaScript zu entwickeln. Es wird gezeigt, wie `if`, `else if`, `else`, `switch`, `for`, `while` und `do...while` Schleifen verwendet werden, um den Programmfluss zu steuern. Außerdem lernen Sie die unterschiedlichen Anwendungsbereiche und Vorteile der einzelnen Strukturen kennen.

---

#### **Voraussetzungen:**
- Grundkenntnisse in HTML und JavaScript
- Ein Texteditor (z.B. Visual Studio Code, Sublime Text, etc.)
- Ein Webbrowser mit Entwicklertools (z.B. Google Chrome, Firefox, etc.)

---

#### **Schritte:**

1. **Vorbereitung:**
   - Öffnen Sie Ihren Ordner für JavaScript-Übungen oder erstellen Sie einen neuen.
   - Erstellen Sie eine neue HTML-Datei, z.B. `control_structures.html`, um den Code auszuführen.

---

2. **HTML-Grundgerüst und `<script>`-Tag:**
   - Fügen Sie ein einfaches HTML-Grundgerüst ein und erstellen Sie ein `<script>`-Tag, um den JavaScript-Code einzufügen.

   Beispiel:
    ```html
    <!DOCTYPE html>
    <html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Kontrollstrukturen in JavaScript</title>
    </head>
    <body>
        <h1>JavaScript Kontrollstrukturen</h1>
        <script>
            // Der JavaScript-Code wird hier eingefügt
        </script>
    </body>
    </html>
    ```

---

3. **If-Else-Struktur:**
   Kontrollstrukturen wie `if`, `else if` und `else` werden verwendet, um bestimmte Codeabschnitte basierend auf Bedingungen auszuführen.

   Beispiel:
   ```javascript
   let temperature = 25;

   if (temperature > 30) {
       console.log("Es ist heiß.");
   } else if (temperature > 20) {
       console.log("Es ist angenehm.");
   } else {
       console.log("Es ist kalt.");
   }
   ```

   **Erklärung:**
   - `if`: Führt den Block aus, wenn die Bedingung wahr ist.
   - `else if`: Überprüft eine zusätzliche Bedingung, wenn die vorherige Bedingung falsch ist.
   - `else`: Führt den Block aus, wenn alle vorherigen Bedingungen falsch sind.

---

4. **Switch-Case-Struktur:**
   Die `switch`-Struktur bietet eine Alternative zu `if`-`else`, wenn es viele mögliche Werte für eine Variable gibt.

   Beispiel:
   ```javascript
   let day = "Monday";

   switch (day) {
       case "Monday":
           console.log("Heute ist Montag.");
           break;
       case "Tuesday":
           console.log("Heute ist Dienstag.");
           break;
       case "Wednesday":
           console.log("Heute ist Mittwoch.");
           break;
       default:
           console.log("Heute ist ein anderer Tag.");
   }
   ```

   **Erklärung:**
   - `switch`: Vergleicht eine Variable oder einen Ausdruck mit mehreren möglichen Werten (`case`).
   - `break`: Beendet die Ausführung des `switch`-Blocks, sobald eine Übereinstimmung gefunden wird.
   - `default`: Führt den Block aus, wenn keine Übereinstimmung gefunden wird.

---

5. **For-Schleife:**
   Eine `for`-Schleife wird verwendet, um Codeblöcke für eine bestimmte Anzahl von Durchläufen zu wiederholen.

   Beispiel:
   ```javascript
   for (let i = 0; i < 5; i++) {
       console.log("Durchlauf Nummer:", i);
   }
   ```

   **Erklärung:**
   - `for`: Besteht aus drei Teilen: Initialisierung (z.B. `let i = 0`), Bedingung (z.B. `i < 5`) und Inkrementierung (z.B. `i++`), die nach jedem Durchlauf ausgeführt wird.

---

6. **While-Schleife:**
   Eine `while`-Schleife wiederholt einen Block so lange, bis eine Bedingung `false` ist.

   Beispiel:
   ```javascript
   let i = 0;
   
   while (i < 5) {
       console.log("While-Durchlauf Nummer:", i);
       i++;
   }
   ```

   **Erklärung:**
   - `while`: Wiederholt den Codeblock, solange die Bedingung (z.B. `i < 5`) wahr ist. Es ist wichtig, den Wert von `i` in der Schleife zu ändern, um eine Endlosschleife zu vermeiden.

---

7. **Do-While-Schleife:**
   Die `do...while`-Schleife führt den Block mindestens einmal aus, bevor die Bedingung überprüft wird.

   Beispiel:
   ```javascript
   let j = 0;

   do {
       console.log("Do-While-Durchlauf Nummer:", j);
       j++;
   } while (j < 5);
   ```

   **Erklärung:**
   - `do...while`: Führt den Block einmal aus und prüft danach die Bedingung. Dies bedeutet, dass der Code mindestens einmal ausgeführt wird, unabhängig von der Bedingung.

---

8. **Kommentare hinzufügen:**
   - Kommentieren Sie den Code, um jeden Abschnitt zu erklären. Kommentare sind wichtig, um den Code verständlicher zu machen.

   Beispiel:
    ```javascript
    // Überprüft die Temperatur und gibt eine Nachricht aus
    let temperature = 25;
    if (temperature > 30) {
        console.log("Es ist heiß.");
    } else {
        console.log("Es ist angenehm oder kalt.");
    }

    // Wiederholt den Code für 5 Durchläufe
    for (let i = 0; i < 5; i++) {
        console.log("Durchlauf:", i);
    }
    ```

---

9. **Testen Sie den Code:**
   - Öffnen Sie die Datei `control_structures.html` im Webbrowser und überprüfen Sie die Ausgaben in der Konsole, um sicherzustellen, dass der Code korrekt funktioniert.

---

#### **Reflexionsfragen:**

1. **Wie kann man `if` und `switch` austauschbar verwenden? Gibt es Vor- und Nachteile?**
   - `if` eignet sich besser für flexible Bedingungen (z.B. Vergleiche mit > oder <), während `switch` für die Auswahl unter mehreren festen Werten effizienter ist.
   - **Vorteil `if`**: Größere Flexibilität bei Bedingungen.
   - **Vorteil `switch`**: Bessere Lesbarkeit, wenn es viele mögliche Werte gibt.
   - **Nachteil `switch`**: Funktioniert nur für feste Werte, keine komplexen Bedingungen.

2. **Was passiert, wenn in einer `while`-Schleife der Counter nicht erhöht wird?**
   - Wenn der Wert der Zählvariablen (`i` in unserem Beispiel) nicht verändert wird, entsteht eine Endlosschleife. Die Schleife läuft weiter und blockiert den Browser oder das Programm, da die Bedingung immer `true` bleibt.

3. **Wann sollten `do...while`-Schleifen verwendet werden?**
   - `do...while`-Schleifen eignen sich, wenn der Code mindestens einmal ausgeführt werden muss, bevor die Bedingung überprüft wird.

**If-Else-Struktur:**

1. **Wann ist es sinnvoll, eine `else if`-Konstruktion zu verwenden, anstatt mehrere `if`-Anweisungen?**
   - Überlegen Sie, wann es effizienter ist, eine Bedingung nur einmal zu prüfen und direkt weiterzugehen, anstatt mehrere `if`-Anweisungen hintereinander zu schreiben.

2. **Was passiert, wenn in einer `if-else if-else`-Struktur keine der Bedingungen erfüllt ist und keine `else`-Anweisung vorhanden ist?**
   - Welche Auswirkungen hat es auf den Code, wenn die `else`-Anweisung weggelassen wird?


**Switch-Case-Struktur:**

1. **Was sind die Vorteile von `switch` gegenüber einer langen Kette von `if-else`-Anweisungen?**
   - Überlegen Sie, in welchen Szenarien `switch` eine einfachere und lesbarere Lösung bieten könnte als `if-else`.

2. **Was passiert, wenn in einem `switch`-Block das `break` vergessen wird?**
   - Wie wirkt sich das auf die Ausführung des Codes aus?

3. **Wie kann der `default`-Fall in einem `switch`-Statement genutzt werden, um Fehlerfälle abzufangen?**


**For-Schleife:**

1. **Wie ändert sich das Verhalten einer `for`-Schleife, wenn die Inkrementierung nach der Bedingung (statt im Inkrement-Teil) durchgeführt wird?**
   - Wie beeinflusst dies den Schleifenverlauf?

2. **Welche Arten von Schleifen können rekursiv durch Funktionen ersetzt werden, und wann ist dies sinnvoll?**


**While-Schleife:**

1. **Was ist der Unterschied zwischen einer `for`-Schleife und einer `while`-Schleife in Bezug auf den Einsatzbereich?**
   - In welchen Fällen ist eine `while`-Schleife besser geeignet als eine `for`-Schleife?

2. **Was ist der potenzielle Nachteil einer `while`-Schleife im Vergleich zu einer `for`-Schleife?**
   - Denken Sie über mögliche Risiken wie Endlosschleifen nach.

**Do-While-Schleife:**

1. **Wann wäre es sinnvoll, eine `do...while`-Schleife anstelle einer normalen `while`-Schleife zu verwenden?**
   - Überlegen Sie, welche Art von Programmen davon profitieren könnte, dass der Code mindestens einmal ausgeführt wird, bevor eine Bedingung überprüft wird.

2. **Was könnte problematisch sein, wenn die Bedingung in einer `do...while`-Schleife nie erfüllt wird?**
   - Welche Auswirkungen hat dies auf die Performance und den Programmablauf?


**Allgemeine Reflexion:**

1. **Wie können Kontrollstrukturen miteinander kombiniert werden, um komplexere Logiken zu implementieren?**
   - Überlegen Sie, wie z.B. `if-else`-Anweisungen innerhalb von Schleifen verwendet werden könnten.

2. **Wie beeinflusst die Wahl der richtigen Kontrollstruktur die Effizienz eines Programms?**
   - Diskutieren Sie die Auswirkungen der Wahl zwischen verschiedenen Schleifen- und Kontrollstrukturen auf die Lesbarkeit und Leistung des Codes.

#### **Zusammenfassung:**
Nach Abschluss dieser Übung sollten Sie ein grundlegendes Verständnis für die verschiedenen Kontrollstrukturen in JavaScript haben und wissen, wie man den Programmfluss mit `if`, `switch`, `for`, `while` und `do...while`-Schleifen steuert.

---

#### **Quellen:**
- [Kontrollstrukturen in JavaScript (MDN)](https://developer.mozilla.org/de/docs/Web/JavaScript/Guide/Control_flow_and_error_handling)
