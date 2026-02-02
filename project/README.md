# Bewerbung Tracker – Project Guide

## 🎯 Ziele

Ziel dieses Projekts ist die Entwicklung einer einfachen Web-Anwendung zur Verwaltung von Bewerbungen.

**Projektziele:**
- Zentrale Erfassung und Verwaltung von Bewerbungen
- Klarer Status-Workflow (Draft → Sent → Interview → Offer / Rejected)
- Unterstützung bei der Interview-Planung
- Export der Daten für externe Auswertung
- Offline-Nutzung ohne Backend-Abhängigkeit

---

## ✅ Features

| Feature | Beschreibung |
|-------|--------------|
| Bewerbung anlegen | Neue Bewerbung mit Pflicht- und Optionalfeldern erfassen |
| Bewerbung bearbeiten | Bestehende Bewerbungen aktualisieren |
| Bewerbung löschen | Bewerbung mit Bestätigungsdialog entfernen |
| Status-Workflow | Fortschritt von Draft bis Offer/Rejected |
| Interview-Datum | Datum/Uhrzeit für Interviews speichern |
| Google Calendar | Interview als Termin via Web-Intent hinzufügen |
| Suche & Filter | Bewerbungen nach Firma, Status und Text filtern |
| Sortierung | Alphabetisch oder nach Datum sortieren |
| CSV-Export | Bewerbungen als Excel-kompatible CSV exportieren |
| LocalStorage | Persistente Speicherung im Browser |

---

## 🚀 How to Run

### Voraussetzungen
- Node.js (LTS)
- npm

### Start (lokal)
```bash
npm install
npm run dev


Danach im Browser öffnen:
http://localhost:3000

```
## 🧪 How to Test
# Automatisierte Tests
```bash
npm test

```
## Test-UI (Playwright)
```bash
npm run test:debug
```
## Manuelle Tests (Kernszenarien)

- werbung anlegen und anzeigen
- flichtfeld-Validierung prüfen
- Statuswechsel durchführen
- Interview-Datum setzen
- Google-Calendar-Link öffnen
- CSV exportieren
- Seite neu laden → Daten bleiben erhalten

## 🎯 Use-Cases
| Use-Case           | Beschreibung                                          |
| ------------------ | ----------------------------------------------------- |
| Bewerbung erfassen | Nutzer erstellt eine neue Bewerbung über das Formular |
| Status verfolgen   | Bewerbung wird schrittweise im Workflow aktualisiert  |
| Interview planen   | Beim Status „Interview“ wird ein Termin erfasst       |
| Kalender-Eintrag   | Interview wird an Google Calendar übergeben           |
| Übersicht behalten | Suche, Filter und Sortierung erleichtern Navigation   |
| Daten exportieren  | Bewerbungen werden als CSV für Excel exportiert       |

## 🔌 API-Notizen
Datenmodell: Application
{
  id: "1738340000000",
  company: "Google",
  position: "Frontend Engineer",
  location: "Berlin",
  appliedDate: "2026-01-31",
  interviewDateTime: "2026-02-10T14:30",
  status: "interview",
  jobLink: "https://...",
  notes: "..."
}
# Geplante REST API (optional, nicht implementiert)
GET    /api/applications
POST   /api/applications
PUT    /api/applications/:id
DELETE /api/applications/:id
POST   /api/applications/export

## 🏛️ Entscheidungen (ADR – light)
ADR-001: Vanilla JavaScript
#Entscheidung: Kein Framework (React/Vue)
Begründung:
Fokus auf Grundlagen
Weniger Abhängigkeiten
Einfaches Debugging
ADR-002: LocalStorage

# Entscheidung: Speicherung im Browser
# Begründung:
Offline-fähig
Kein Backend notwendig
Schnelle Implementierung

# ADR-003: Google Calendar Web-Intent
# Entscheidung: Kein OAuth, sondern Web-Link
# Begründung:
Keine Token-Verwaltung
Nutzer bestätigt Termin selbst
Datenschutzfreundlich
# ADR-004: CSV-Export
# Entscheidung: CSV statt XLSX
# Begründung:
Excel-kompatibel
Keine externe Library
Einfach zu erzeugen

### Schwerpunkt 1: Interview-Planung mit Google Calendar (Motivation & Nutzen)
**Motivation:** Bewerbungen sind oft unübersichtlich – besonders sobald Interviews starten. Ein schneller Weg, Interviewtermine direkt in den Kalender zu übernehmen, reduziert Stress und verhindert vergessene Termine.  
**Nutzen:** Mit einem Klick wird ein vorbefüllter Termin in Google Calendar geöffnet (Titel, Datum/Zeit, Details). Die Nutzer:innen behalten alle Interviews zentral im Kalender.

**Technische Umsetzung (nachvollziehbar):**
- Das Interview-Datum/Zeit wird im Bewerbungsobjekt als `interviewDateTime` gespeichert (ISO-Format).
- Beim Status `interview` erscheint ein Button **"Add to Google Calendar"**.
- Der Button erzeugt einen Google-Calendar **Web-Intent** (TEMPLATE-Link), z. B.:
  - `text` = Interviewtitel (Firma + Position)
  - `dates` = Start/Ende aus `interviewDateTime`
  - `details` = Notizen/Link (optional)
  - `location` = Ort (optional)
- Danach wird der Link in einem neuen Tab geöffnet (`window.open(...)`).

**Entscheidung (warum so):**
- **Web-Intent statt OAuth** → keine Token-Verwaltung, schneller MVP, datenschutzfreundlich.
- Nutzer:innen bestätigen den Termin selbst → transparent und kontrollierbar.

**Vorführbar im Abgabegespräch (Demo-Schritte):**
1. Bewerbung erstellen
2. Status auf **Interview** setzen
3. Interview-Datum/Zeit speichern
4. Klick auf **Add to Google Calendar** → Kalender öffnet sich mit vorausgefülltem Termin


### Schwerpunkt 2: CSV Export für Auswertung (Motivation & Nutzen)
**Motivation:** Bewerbungen werden häufig für Reports oder persönliche Übersicht in Excel/Google Sheets ausgewertet (z. B. wie viele Bewerbungen pro Monat, Status-Verteilung).  
**Nutzen:** Ein Export ermöglicht Analyse und Backup – ohne Backend.

**Technische Umsetzung (nachvollziehbar):**
- Die gespeicherten Bewerbungen werden zu CSV-Zeilen transformiert.
- Sonderzeichen werden korrekt escaped (z. B. Anführungszeichen).
- Der Download erfolgt im Browser über `Blob` + temporären `<a download>` Link.
- Optional wird ein BOM (`\uFEFF`) verwendet, damit Excel UTF-8 korrekt erkennt.

**Entscheidung (warum so):**
- **CSV statt XLSX** → keine externe Library nötig, sehr kompatibel, schnell implementierbar.
- Fokus auf Kernanforderung „Export“ und gute Demo-Fähigkeit.

**Vorführbar im Abgabegespräch (Demo-Schritte):**
1. Mehrere Bewerbungen anlegen
2. Klick auf **Export CSV**
3. Datei in Excel öffnen → Daten korrekt in Spalten

## 🎥 Demo & Screenshots

**Erste Schritte**:
1. Klick "+ Add Application"
2. Fülle Formular aus (Pflicht: Unternehmen, Position)
3. Klick "Save"
4. Klick "Next" um Status zu erhöhen (Draft → Sent → Interview)
5. Bei Interview: Datum/Zeit eintragen, "Add to Google Calendar" klicken
6. "Export CSV" um Daten zu exportieren

### Demo (GIF)
![Demo Bewerbung Tracker](public/images/Animation.gif)

### Screenshots (Kernfeatures)
**Main View**
![Main View](public/images/main-view.png)

**Add / Edit Modal**
![Add/Edit Modal](public/images/add-edit-modal.png)

**Interview + Google Calendar**
![Interview + Calendar](public/images/interview-calendar.png)

**CSV Export (Excel)**
![CSV Export](public/images/csv-export-excel.png)





