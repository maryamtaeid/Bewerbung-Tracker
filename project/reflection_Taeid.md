# Reflexion – Bewerbung Tracker  
**Name:** Maryam Taeid  
**Lehrveranstaltung:** Web Application Development  
**Semester:** 3. Semester  

---

## 📘 Was habe ich gelernt?

In diesem Projekt habe ich gelernt, wie eine vollständige Web-Anwendung ohne Frameworks umgesetzt werden kann. Besonders wichtig war für mich das Verständnis von **Vanilla JavaScript** und der sauberen Trennung von Logik, UI und Datenhaltung.

Konkret habe ich gelernt:
- Wie CRUD-Funktionalität (Create, Read, Update, Delete) mit JavaScript umgesetzt wird
- Wie **LocalStorage** für persistente Datenspeicherung im Browser genutzt werden kann
- Wie ein klarer **Status-Workflow** modelliert und im UI sichtbar gemacht wird
- Wie Benutzerinteraktionen (Buttons, Formulare, Modals) über Event Handling gesteuert werden
- Wie Daten clientseitig validiert und verarbeitet werden

Zusätzlich habe ich mein Verständnis für **Projektstruktur**, **README-Dokumentation** und nachvollziehbare technische Entscheidungen verbessert.

---

## ⚠️ Herausforderungen

Eine der größten Herausforderungen war die Verwaltung des Anwendungszustands ohne Framework (kein React, kein State-Management).  
Da alle Daten im LocalStorage liegen, musste ich sicherstellen, dass:

- Änderungen sofort gespeichert werden
- Die UI nach jeder Änderung korrekt neu gerendert wird
- Status-Übergänge logisch korrekt ablaufen

Eine weitere Herausforderung war die **Google Calendar Integration**.  
Hier musste ich mich entscheiden, ob ich:
- einen komplexen OAuth-Flow implementiere  
- oder eine einfachere, aber saubere Lösung verwende

Auch der **CSV-Export** war nicht trivial, da Sonderzeichen korrekt behandelt werden müssen, damit Excel die Datei richtig öffnet.

---

## 🔧 Technische Entscheidungen & Begründung

- **Vanilla JavaScript statt Framework**  
  → Besseres Verständnis der Grundlagen, weniger Abhängigkeiten, ideal für ein Lernprojekt.

- **LocalStorage statt Backend**  
  → Offline-fähig, kein Server notwendig, schnelle Umsetzung eines MVP.

- **Google Calendar Web-Intent statt OAuth**  
  → Datenschutzfreundlich, keine Token-Verwaltung, Nutzer:innen behalten Kontrolle.

- **CSV-Export statt XLSX**  
  → Excel-kompatibel ohne externe Libraries, einfach und zuverlässig.

Diese Entscheidungen haben das Projekt übersichtlich gehalten und gleichzeitig eine funktionale Anwendung ermöglicht.

---

## 🚀 Was würde ich als Nächstes verbessern?

In einem nächsten Schritt würde ich:
- ein **Backend mit Datenbank** (z. B. PostgreSQL) hinzufügen
- eine **REST API** implementieren
- OAuth für Google Calendar integrieren
- Tests mit Playwright weiter ausbauen
- die Anwendung als **PWA** verfügbar machen

---

## 🎯 Fazit

Das Projekt hat mir geholfen, den kompletten Entwicklungsprozess einer Web-Anwendung zu verstehen – von der Idee über die technische Umsetzung bis zur Dokumentation.  
Besonders wertvoll war die Kombination aus funktionaler Umsetzung und reflektierter Entscheidungsfindung.
