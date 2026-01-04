### Optimierte Übungsanleitung: Formular Validierung mit JavaScript

**Ziel der Übung:**  
In dieser Übung wird die grundlegende **clientseitige Validierung** eines Formulars mit JavaScript erklärt. Die Validierung sorgt dafür, dass bestimmte Felder wie Benutzername und Passwort korrekt ausgefüllt sind, bevor das Formular zur weiteren Verarbeitung gesendet wird. Diese clientseitige Validierung ergänzt die serverseitige Validierung, um eine schnellere und benutzerfreundlichere Überprüfung zu gewährleisten.

---

### Schritte zur Umsetzung:

1. **Erstellen Sie eine HTML-Seite mit einem einfachen Formular:**
    - Das Formular enthält Felder für den Benutzernamen und das Passwort sowie eine Schaltfläche zum Einreichen.
    - Fehlermeldungen werden eingeblendet, wenn die Validierung fehlschlägt.

2. **Verwenden Sie JavaScript zur Validierung:**
    - Der JavaScript-Code überprüft, ob die Felder ausgefüllt wurden, bevor das Formular abgeschickt wird. Falls ein Feld leer ist, wird eine Fehlermeldung angezeigt.

---

### **HTML-Code:**

```html
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Formularvalidierung</title>
</head>
<body>

<form id="myForm">
  <label for="username">Benutzername:</label>
  <input type="text" id="username" name="username" required>
  <span id="usernameError" style="color: red; display: none;">Bitte Benutzernamen eingeben.</span>
  
  <br><br>

  <label for="password">Passwort:</label>
  <input type="password" id="password" name="password" required>
  <span id="passwordError" style="color: red; display: none;">Bitte Passwort eingeben.</span>

  <br><br>

  <button type="submit">Einreichen</button>
</form>

<script src="validation.js"></script>

</body>
</html>
```

- **Beschreibung:**
    - Das Formular enthält zwei Felder: eines für den **Benutzernamen** und eines für das **Passwort**. Jedes Feld hat eine verborgene Fehlermeldung (`span`), die bei einer fehlgeschlagenen Validierung angezeigt wird.

---

### **JavaScript-Code (validation.js):**

```javascript
document.getElementById('myForm').addEventListener('submit', function(event) {
  // Verhindert das Standardverhalten des Formulars (kein direktes Senden)
  event.preventDefault();

  // Variable, um den Validierungsstatus zu halten
  let formIsValid = true;

  // Eingabewerte holen
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Überprüfen, ob der Benutzername leer ist
  if (!username) {
    document.getElementById('usernameError').style.display = 'inline';
    formIsValid = false;
  } else {
    document.getElementById('usernameError').style.display = 'none';
  }

  // Überprüfen, ob das Passwort leer ist
  if (!password) {
    document.getElementById('passwordError').style.display = 'inline';
    formIsValid = false;
  } else {
    document.getElementById('passwordError').style.display = 'none';
  }

  // Wenn das Formular gültig ist, könnte es hier gesendet werden
  if (formIsValid) {
    // Hier könnte ein Ajax-Call oder form.submit() stehen
    console.log('Formular ist gültig und kann gesendet werden!');
  }
});
```

---

### Erweiterungen für die Validierung:

1. **E-Mail-Validierung:**  
   Fügen Sie ein E-Mail-Feld hinzu und überprüfen Sie, ob der Benutzer eine gültige E-Mail-Adresse eingegeben hat.
   ```html
   <label for="email">E-Mail:</label>
   <input type="email" id="email" name="email" required>
   <span id="emailError" style="color: red; display: none;">Bitte gültige E-Mail eingeben.</span>
   ```

   **JavaScript-Teil zur E-Mail-Validierung:**
   ```javascript
   const email = document.getElementById('email').value;
   const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

   if (!email.match(emailPattern)) {
     document.getElementById('emailError').style.display = 'inline';
     formIsValid = false;
   } else {
     document.getElementById('emailError').style.display = 'none';
   }
   ```

2. **Passwortstärke:**  
   Überprüfen Sie, ob das Passwort bestimmten Kriterien entspricht, wie Mindestlänge, Großbuchstaben, Kleinbuchstaben und spezielle Zeichen.

   **Beispiel für die Passwortstärken-Validierung:**
   ```javascript
   const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

   if (!password.match(passwordPattern)) {
     document.getElementById('passwordError').style.display = 'inline';
     document.getElementById('passwordError').textContent = 'Das Passwort muss mindestens 8 Zeichen lang sein und eine Zahl, ein Sonderzeichen, sowie Groß- und Kleinbuchstaben enthalten.';
     formIsValid = false;
   } else {
     document.getElementById('passwordError').style.display = 'none';
   }
   ```

3. **Echtzeit-Validierung:**
    - Fügen Sie Event Listener hinzu, die während der Eingabe dynamisch die Felder validieren. Das verbessert die Benutzererfahrung und reduziert Fehlermeldungen nach dem Absenden des Formulars.

---

### Reflexionsfragen:

1. **Warum ist clientseitige Validierung wichtig?**
    - Sie verbessert die Benutzererfahrung durch sofortiges Feedback und reduziert unnötige Anfragen an den Server. Dennoch sollte sie nie die serverseitige Validierung ersetzen, da Client-seitige Validierung leicht umgangen werden kann.

2. **Wie könnte man die Validierung erweitern, um spezifischere Bedingungen zu überprüfen?**
    - Durch Hinzufügen von RegEx-Prüfungen für E-Mail-Formate, komplexe Passwortanforderungen oder sogar das Überprüfen, ob Benutzername oder E-Mail bereits existieren, kann die Validierung verbessert werden. Zudem können fortschrittlichere JavaScript-Frameworks wie **jQuery** oder **React** verwendet werden, um Validierungslogik zu vereinfachen.

3. **Welche weiteren Validierungsarten könnten nützlich sein?**
    - **Numerische Validierung**: Überprüfung von Feldern auf Zahlen, wie z.B. Altersangaben oder Telefonnummern.
    - **Längenüberprüfung**: Sicherstellen, dass bestimmte Eingaben nicht zu kurz oder zu lang sind, z.B. bei Nachrichtenfeldern oder Kommentaren.

---

### Fazit:
Diese Übung zeigt, wie Sie grundlegende Formularvalidierung mit JavaScript durchführen können, um sicherzustellen, dass Eingaben korrekt und vollständig sind, bevor ein Formular gesendet wird. Diese Techniken lassen sich leicht erweitern, um komplexere Validierungen und benutzerdefinierte Regeln zu implementieren, die die Sicherheit und Funktionalität Ihrer Webanwendungen verbessern.