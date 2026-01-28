### Formulare und Gliederungen

Das HTML-Element `fieldset` wird verwendet, um mehrere Formularelemente zu gruppieren. In Kombination mit dem Element `legend` kann eine Beschriftung für die Gruppe von Elementen hinzugefügt werden. Das `progress` Element stellt den Fortschritt einer Aufgabe dar.

#### Einführung:
1. Erstellen Sie ein neues HTML-Dokument.
2. Fügen Sie ein `form`-Element hinzu.
3. Verwenden Sie das `fieldset`-Element, um eine Gruppe von ähnlichen Formularelementen zu erstellen. Zum Beispiel eine Gruppe für persönliche Informationen wie Name und E-Mail.
4. Verwenden Sie `legend` innerhalb von `fieldset`, um eine Beschriftung für die Gruppe hinzuzufügen.
5. Fügen Sie ein `progress`-Element hinzu, um den Fortschritt der Formularausfüllung anzuzeigen. Setzen Sie den Anfangswert auf 0.

#### Eigenständige Erweiterung:
1. Erstellen Sie mehrere `fieldset`-Gruppen für verschiedene Kategorien von Formularelementen (z.B. Kontaktinformationen, Zahlungsinformationen etc.).
2. (**spätere Übung mit JavaScript**) Experimentieren Sie mit dem Attribut `value` des `progress`-Elements, um den Fortschritt dynamisch zu aktualisieren.

#### Zeitliche Einschätzung ohne Vorkenntnisse:
- Einarbeitung und Recherche: 15 Minuten
- Implementierung: 30 Minuten
- Validierung und Korrekturen: 15 Minuten

  **Gesamtdauer**: Etwa 1 Stunde

#### Zeitschätzung mit Vorkenntnissen:
Ungefähr 20 Minuten bis 30 Minuten

#### Beispielcode:

```html
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Fieldset, Legend und Progress in Formularen</title>
</head>
<body>

  <form>
    <!-- Fieldset für persönliche Informationen -->
    <fieldset>
      <!-- Legend für den Fieldset -->
      <legend>Persönliche Informationen</legend>
      
      <label for="name">Name:</label>
      <input type="text" id="name" name="name"><br>
      
      <label for="email">E-Mail:</label>
      <input type="email" id="email" name="email"><br>
    </fieldset>

    <!-- Fieldset für Zahlungsinformationen -->
    <fieldset>
      <legend>Zahlungsinformationen</legend>
      
      <label for="card">Kreditkartennummer:</label>
      <input type="text" id="card" name="card"><br>
    </fieldset>

    <!-- Progress-Element -->
    <label for="progress">Fortschritt:</label>
    <progress id="progress" value="0" max="100"></progress><br>
  
    <!-- Submit-Button -->
    <input type="submit" value="Absenden">
  </form>

</body>
</html>
```

Hier haben wir zwei `fieldset`-Elemente, eines für persönliche Informationen und eines für Zahlungsinformationen, jeweils mit einer zugehörigen `legend`. Ein `progress`-Element zeigt den Fortschritt der Aufgabe an, in diesem Fall das Ausfüllen des Formulars. Ein weiteres Beispiel wird anhand einer [Benutzerregistrierung](example_registration.md) beschrieben.