# Reflexion: Webserver und Datenverarbeitung
 

## Einleitung
In dieser Übungsreihe habe ich die Grundlagen der serverseitigen Entwicklung mit Node.js und PHP sowie den Umgang mit verschiedenen Datenformaten gelernt. Die Übungen deckten den gesamten Weg von einfachen HTTP-Requests bis hin zur dauerhaften Datenspeicherung ab.

---

## 1. Request-Response-Zyklus & Formulare (Aufgabe 4 & 5)
Der Fokus lag hier auf der Arbeit mit **Express.js**. Ich habe gelernt, wie man GET- und POST-Anfragen verarbeitet. 
* **Wichtigste Erkenntnis:** Ohne den `body-parser` kann Node.js die Daten aus einem POST-Formular nicht lesen. 
* **Statisch vs. Dynamisch:** Ich habe verstanden, dass statische Inhalte (HTML/CSS) direkt ausgeliefert werden, während dynamische Inhalte (wie die aktuelle Uhrzeit) erst zum Zeitpunkt der Anfrage vom Server generiert werden.

## 2. PHP & Apache (Aufgabe 6)
Durch den Einsatz von **XAMPP** habe ich eine Alternative zu Node.js kennengelernt. 
* **Erfahrung:** Es war interessant zu sehen, wie Apache als Webserver fungiert. In der `index.php` habe ich externe JSON-Daten geladen und direkt als HTML-Galerie ausgegeben. Hier erfolgt das Rendering komplett auf dem Server (Server-Side Rendering).

## 3. Datenformate im Vergleich (Aufgabe 7 & 8)
Ich habe mit **JSON, XML und CSV** gearbeitet. 
* **Fazit:** JSON ist am einfachsten zu handhaben, da es nativ zu JavaScript passt. 
* **AJAX & Fetch:** In Aufgabe 8 habe ich gelernt, wie man mit der `fetch`-API Daten von externen Servern lädt, ohne die Seite neu zu laden (AJAX). Die Implementierung einer Suchfunktion und eines Lade-Status ("Loading...") hat die User Experience deutlich verbessert.

## 4. Sicherheit (CORS) & Persistenz (Aufgabe 9 & 10)
* **CORS:** Ich habe gelernt, dass Browser den Zugriff auf Ressourcen blockieren, wenn die Domain oder der Port nicht übereinstimmen (Same-Origin-Policy). Der Server muss dies explizit über Header wie `Access-Control-Allow-Origin` erlauben.
* **Datenspeicherung:** In Aufgabe 10 habe ich ein System gebaut, um Städte in einer `cities.json` Datei zu speichern. 
* **Async/Await:** Der Wechsel von Callbacks zu `async/await` bei Dateioperationen (`fs/promises`) war ein großer Schritt für die Code-Lesbarkeit und Performance.

## 5. Asynchrones JavaScript (Aufgabe 11)
Die letzte Übung hat das Konzept von **Promises** vertieft. 
* **Erkenntnis:** Asynchroner Code verhindert, dass die Website "einfriert", während sie auf Daten wartet. `async/await` ist dabei eine sehr elegante Schreibweise, um diesen Code wie normalen, sequentiellen Code aussehen zu lassen, ohne den Event-Loop zu blockieren.

---

## Persönliches Fazit
Die größten Schwierigkeiten hatte ich anfangs mit den Ports (z.B. Port 80 vs. 3000) und der Installation von Modulen wie `dotenv`. Durch das Debugging habe ich aber ein tieferes Verständnis dafür bekommen, wie Web-Technologien im Hintergrund zusammenspielen. Ich fühle mich nun bereit, komplexere Full-Stack-Anwendungen zu entwickeln.