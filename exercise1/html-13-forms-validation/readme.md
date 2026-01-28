### Übungsanleitung: Browsereigene Validierung in Formularen

#### Ziel der Übung:
In dieser Übung werden wir uns auf die Validierung von Formularen konzentrieren, die direkt im Browser ohne zusätzliches JavaScript ausgeführt wird. Wir werden die `pattern`, `min`, `max` und `required` Attribute verwenden, um die Eingaben der Benutzer zu validieren.

#### Anforderungen:
1. **Eingabemuster mit `pattern`**: 
   - Erstellen Sie ein Textfeld für eine E-Mail-Adresse und verwenden Sie das `pattern`-Attribut, um sicherzustellen, dass nur eine gültige E-Mail-Adresse eingegeben werden kann.
   - Sehen Sie sich das [RegexOne Tutorial](https://regexone.com/) an, um sich mit dem Thema Regex weiter auseinander zusetzen.
   - Versuchen Sie auch andere Muster zur Erkennung von Eingabemustern, siehe [Regex README](regex.md).

2. **Ober- und Untergrenzen**: Erstellen Sie ein Zahlenfeld für das Alter und verwenden Sie die Attribute `min` und `max`, um sicherzustellen, dass nur Zahlen zwischen 0 und 120 eingegeben werden können.

3. **Pflichtfelder mit `required`**: Fügen Sie dem Formular Pflichtfelder hinzu, die nicht leer gelassen werden können. Verwenden Sie hierfür das `required`-Attribut.

#### Zeitliche Einschätzung ohne Vorkenntnisse:
- Einarbeitung und Recherche: 15 Minuten
- Implementierung: 30 Minuten
- Validierung und Korrekturen: 15 Minuten

  **Gesamtdauer**: Etwa 1 Stunde

#### Zeitschätzung mit Vorkenntnissen:
Ungefähr 20 Minuten bis 30 Minuten

#### Anweisungen:

1. **Eingabemuster mit `pattern`**: Für die E-Mail-Validierung könnten Sie das `pattern` Attribut wie folgt verwenden:
    ```html
    <label for="email">E-Mail:</label>
    <input type="text" id="email" name="email" pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$" required>
    ```

2. **Ober- und Untergrenzen**: Für die Alterseingabe könnten Sie `min` und `max` wie folgt verwenden:
    ```html
    <label for="age">Alter:</label>
    <input type="number" id="age" name="age" min="0" max="120">
    ```

3. **Pflichtfelder mit `required`**: Sie können das `required` Attribut zu jedem Eingabefeld hinzufügen, das obligatorisch ausgefüllt werden muss:
    ```html
    <label for="username">Benutzername:</label>
    <input type="text" id="username" name="username" required>
    ```

Nachdem Sie das Formular erstellt haben, testen Sie es ausgiebig, um sicherzustellen, dass diese ersten Validierungen korrekt funktioniert.

Achten Sie darauf, dass nicht immer alle Attribute in einem Input-Feld angewendet werden und dass sich die notwendigen oder möglichen Attribute nach Art des Input-Felds ändern können. Versuchen Sie herauszufinden welche Attribute stets verfügbar sind und verwendet werden sollen / müssen.

#### Zusätzliche Herausforderung:
- Versuchen Sie, zusätzlich eine benutzerdefinierte Fehlermeldung für ungültige Eingaben anzuzeigen.
