# Bewerbung Tracker – Project Guide

## 📋 Projektübersicht

Dieses Verzeichnis enthält die **Hauptanwendung** für Bewerbungs-Management. Die App ist ein **Vanilla JavaScript MVP** mit LocalStorage-Backend und Google Calendar Integration.

**Siehe auch**: [../README.md](../README.md) für allgemeinen Projekt-Überblick, Ordnerstruktur, Tech-Stack.

---

## 🎯 Ziele & Anforderungen

### Hauptziele
1. ✅ **Zentralisierte Verwaltung**: Alle Bewerbungen an einem Ort
2. ✅ **Status-Tracking**: Von "Draft" bis "Offer/Rejected"
3. ✅ **Interview-Planung**: Mit Google Calendar Integration
4. ✅ **Daten-Export**: CSV für Excel/Reports
5. ✅ **Offline-Ready**: Keine Internetverbindung nötig

---

## ✅ Features (Detailliert)

| Feature | Beschreibung | Status |
|---------|-------------|--------|
| **Add/Edit/Delete** | Bewerbungen verwalten | ✅ Implementiert |
| **Status-Workflow** | Draft → Sent → Interview → Offer/Rejected | ✅ Implementiert |
| **Interview DateTime** | Datum/Zeit für Interviews speichern | ✅ Implementiert |
| **Google Calendar** | Web-Intent Integration für Events | ✅ Implementiert |
| **Search & Filter** | Suche, Status/Firma Filter, Sortierung | ✅ Implementiert |
| **CSV Export** | Alle Daten in Excel exportieren | ✅ Implementiert |
| **LocalStorage** | Persistente Speicherung im Browser | ✅ Implementiert |
| **Responsive Design** | Mobile-friendly UI | ✅ Implementiert |

---

## 🚀 How to Run

### Installation & Start

```bash
# 1. Dependencies installieren
npm install

# 2. Dev Server starten
npm run dev

# 3. Browser öffnen
# http://localhost:3000
```

### Erste Schritte

1. Klick "+ Add Application"
2. Fülle Pflichtfelder aus (Company, Position)
3. Klick "Save"
4. Karte erscheint in der Liste
5. Klick "Next" um Status zu erhöhen
6. Bei Status "Interview": Datum/Zeit eintragen, "Add to Google Calendar" klicken
7. Klick "Export CSV" um Daten zu exportieren

---

## 🧪 How to Test

### Manuelle Tests (Smoke Tests)

```bash
npm run dev
# Browser: http://localhost:3000
```

**Kernszenarien**:

#### Test 1: Create & Read
✓ "+ Add Application" klicken  
✓ Company: "Google", Position: "Engineer" füllen  
✓ "Save" klicken  
✓ Karte sollte oben erscheinen  

#### Test 2: Validation  
✓ "+ Add Application" klicken  
✓ Versuche "Save" ohne Company  
✗ Alert: "Company is required" sollte erscheinen  

#### Test 3: Status Workflow
✓ Bewerbung starten mit Status "Sent"  
✓ Klick "Next" → Status wird "Interview"  
✓ Klick "Next" → Button verschwindet (letzter progressiver Status)  
✓ Klick "Mark Offer" → Status wird "Offer" (grün)  

#### Test 4: Interview DateTime
✓ Bewerbung auf Status "Interview" setzen  
✓ "Edit" klicken → Interview DateTime Input sollte sichtbar sein  
✓ Datum/Zeit eintragen: "2026-02-10T14:30"  
✓ "Save" klicken  
✓ Karte zeigt: "Interview: 2/10/2026, 2:30:00 PM"  
✓ Button "Add to Google Calendar" sollte sichtbar sein  

#### Test 5: Google Calendar
✓ Klick "Add to Google Calendar"  
✓ Neuer Tab öffnet sich mit Google Calendar  
✓ Event ist vorausgefüllt (Title, Date, Time, Location, Details)  
✓ Klick "Save" in Google Calendar  

#### Test 6: Search & Filter
✓ 3+ Bewerbungen hinzufügen  
✓ Search: Gib "Google" ein → Nur Google-Bewerbungen sichtbar  
✓ Filter Status: Wähle "Interview" → Nur Interview-Bewerbungen  
✓ Company Filter: Wähle eine Firma → Nur deren Bewerbungen  
✓ Sort: "Company A–Z" → Alphabetisch sortiert  

#### Test 7: CSV Export
✓ Klick "Export CSV"  
✓ File Download startet: `applications_export_...csv`  
✓ Öffne in Excel  
✓ Spalten: id, company, position, status, interviewDateTime, etc.  
✓ Daten sind korrekt formatiert  

#### Test 8: LocalStorage Persistence
✓ Füge 2 Bewerbungen hinzu  
✓ Schließe Browser-Tab  
✓ Öffne http://localhost:3000 erneut  
✓ Bewerbungen sollten immer noch da sein  

#### Test 9: Delete
✓ Klick "Delete" auf einer Karte  
✓ Confirm Popup erscheint  
✓ Klick OK  
✓ Karte verschwindet  

#### Test 10: Responsive Design
✓ Öffne DevTools (F12)  
✓ Toggle Device Toolbar (iPhone, iPad, Desktop)  
✓ Layout sollte sich anpassen  
✓ Buttons sollten Touch-friendly sein  

---

## 🔌 API & Datenmodell

### Application Object
```javascript
{
  id: "1738340000000",
  company: "Google",
  position: "Frontend Engineer",
  location: "Berlin",
  appliedDate: "2026-01-31",
  interviewDateTime: "2026-02-10T14:30:00",
  status: "interview",  // draft | sent | interview | offer | rejected
  jobLink: "https://...",
  notes: "..."
}
```

### Zukünftig (Phase 3): REST API
```
GET    /api/applications           → List all
POST   /api/applications           → Create
PUT    /api/applications/:id       → Update
DELETE /api/applications/:id       → Delete
POST   /api/applications/export    → CSV Download
```

---

## 📂 Dateistruktur

```
project/
├── public/
│   ├── index.html                # UI, Modal, Buttons
│   ├── css/
│   │   └── styles.css            # Responsive Styling (Flexbox/Grid)
│   └── js/
│       ├── app.js                # Main Logic (CRUD, CSV, Events)
│       ├── ui.js                 # Card Rendering, Google Cal Link
│       ├── storage.js            # LocalStorage Interface
│       └── validators.js         # Form Validation
├── src/
│   └── server.js                 # Express.js Server
└── package.json
```

---

## 🏛️ Architecture Decisions

Detailliert in: [../TECHNICAL.md](../TECHNICAL.md)

1. **Vanilla JS**: MVP-Speed, keine Dependencies
2. **LocalStorage**: Offline-Ready, zero backend
3. **Google Web-Intent**: GDPR-konform, nutzer-kontrolliert
4. **CSV Export**: Keine externe Library, Excel-kompatibel

---

## 📚 Weiterführende Dokumentation

- **[../README.md](../README.md)** – Projekt-Überblick, Tech-Stack, Quick Start
- **[../TECHNICAL.md](../TECHNICAL.md)** – Use-Cases, API-Design, ADRs
- **[../reflection_Taeid.md](../reflection_Taeid.md)** – Reflexion & Learnings

---

## 🎯 Use-Cases (Detailliert)

### Typische Use-Cases

| Use-Case | Szenario |
|----------|----------|
| **Bewerbung erfassen** | Nutzer füllt die Form aus und speichert eine neue Bewerbung (Unternehmen, Position, Datum) |
| **Status verfolgen** | Bewerbung wird von "Draft" → "Sent" → "Interview" → "Offer" oder "Rejected" verschoben |
| **Interview planen** | Beim Status "Interview" kann Nutzer Datum/Uhrzeit eintragen und direkt zu Google Calendar exportieren |
| **Report erstellen** | Nutzer exportiert alle Bewerbungen als CSV und öffnet sie in Excel für Analyse |
| **Suchen & Filtern** | Schnelle Navigation durch Suchleiste, Status-Filter, Firmenliste, Sortierung |

---

## 💻 Technologien & Tools

| Layer | Technologie | Begründung |
|-------|-------------|-----------|
| **Frontend** | Vanilla JavaScript (ES6+) | Einfach, schnell, ohne Build-Dependencies; ideal für Lernprojekt und Prototypen |
| **Styling** | CSS3 (Flexbox, Grid) | Mobile-responsive Design ohne Framework; semantisches CSS mit BEM-Notation |
| **Storage** | LocalStorage (Browser) | Nutzer-Daten bleiben lokal; kein Server nötig für MVP; einfache JSON-Serialisierung |
| **Backend** | Node.js + Express (optional) | Nur für statische Assets und OAuth-Callback (Google Calendar Integration) |
| **Kalender-Integration** | Google Calendar API (TEMPLATE) | Einfacher Web-Intent ohne OAuth für MVP; authentifizierter Zugriff später optional |
| **Export** | CSV-Download (JavaScript) | Sofortige Generierung im Browser; Excel-kompatibel mit BOM |
| **Testing** | Playwright (optional) | E2E-Tests für UI-Workflows; Überprüfung von Filterung, Sortierung, Export |

---

## 🏗️ Software-Pipeline & Architektur

### System-Übersicht

```
┌─────────────────────────────────────────────────────────────┐
│                        Nutzer (Browser)                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Frontend (Public Assets)               │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │  index.html (Structure & Modal Form)         │  │   │
│  │  │  - Toolbar (Search, Filter, Sort)           │  │   │
│  │  │  - Application Cards List                    │  │   │
│  │  │  - Add/Edit Modal Form                       │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │       CSS Styling (styles.css)               │  │   │
│  │  │  - Responsive Grid/Flexbox Layout           │  │   │
│  │  │  - Status Badge Styling                     │  │   │
│  │  │  - Modal & Form Components                  │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────────────────┐  │   │
│  │  │         JavaScript Modules (js/)            │  │   │
│  │  │                                              │  │   │
│  │  │  app.js (Main Logic)                        │  │   │
│  │  │  ├─ Create/Edit applications                │  │   │
│  │  │  ├─ Status progression (next, final)        │  │   │
│  │  │  ├─ CSV export                              │  │   │
│  │  │  ├─ Modal open/close handlers               │  │   │
│  │  │  └─ Google Calendar link generation         │  │   │
│  │  │                                              │  │   │
│  │  │  ui.js (Rendering)                          │  │   │
│  │  │  ├─ Application cards rendering             │  │   │
│  │  │  ├─ Add to Google Calendar button           │  │   │
│  │  │  ├─ Status badge styling                    │  │   │
│  │  │  └─ Interview datetime display              │  │   │
│  │  │                                              │  │   │
│  │  │  storage.js (Persistence)                   │  │   │
│  │  │  ├─ loadApps() → JSON.parse(LocalStorage)   │  │   │
│  │  │  └─ saveApps() → JSON.stringify(LocalStorage)│ │   │
│  │  │                                              │  │   │
│  │  │  validators.js (Input Validation)           │  │   │
│  │  │  ├─ Required fields check (company, pos.)   │  │   │
│  │  │  └─ URL format validation                   │  │   │
│  │  └──────────────────────────────────────────────┘  │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Event Delegation (Dynamic Button Handlers)        │   │
│  │  - Click: Next, Offer, Reject, Edit, Delete        │   │
│  │  - Change: Status filter, Search, Sort             │   │
│  │  - Submit: Form save (Add/Edit application)        │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
           │                      │                      │
           ▼                      ▼                      ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  LocalStorage    │  │ Google Calendar  │  │  CSV Download    │
│ (Applications)   │  │ (TEMPLATE Link)  │  │ (Browser Blob)   │
│                  │  │                  │  │                  │
│ Key:             │  │ → Opens Google   │  │ → File Download  │
│ "bewerbung_...   │  │   with prefilled │  │   (Excel compat) │
│ v1"              │  │   event data     │  │                  │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

### Datenfluss: Bewerbung hinzufügen

```
Nutzer füllt Form
       │
       ▼
Form Submit Event (app.js)
       │
       ▼
createAppFromForm() → appData Object
       │
       ▼
validateApp() → { isValid: bool, errors: {...} }
       │
       ├─ Fehler? ────→ alert() & return
       │
       └─ OK? 
            │
            ▼
         apps.unshift(appData)
            │
            ▼
         saveApps(apps) → LocalStorage
            │
            ▼
         refresh() → renderApps()
            │
            ▼
    UI Updated (Card List)
            │
            ▼
    Modal schließen
```

### Datenfluss: Interview-Status mit Google Calendar

```
Nutzer klickt "Next" Button
       │
       ▼
if(newStatus === "interview"):
       │
       ├─ Speiche Status "interview"
       │
       ├─ Öffne Edit Modal
       │
       └─ Zeige interviewDateTime Feld
            │
            ▼
Nutzer gibt Datum/Zeit ein & speichert
       │
       ▼
saveApps() → LocalStorage mit interviewDateTime
       │
       ▼
renderApps() zeigt Card mit:
       │ - Interview: <Datetime>
       │ - Button "Add to Google Calendar"
       │
       ▼
Nutzer klickt "Add to Google Calendar"
       │
       ▼
gcalLink() generiert URL mit TEMPLATE action
       │
       ├─ start/end Datumsformat: YYYYMMDDTHHMMSSZ
       ├─ title: "Interview — Company (Position)"
       ├─ details: Notizen
       └─ location: Ort
       │
       ▼
window.open(gcalLink) oder <a href>
       │
       ▼
Google Calendar öffnet im neuen Tab
       │
       ▼
Nutzer bestätigt & speichert Event in Google
```

### Datenfluss: CSV-Export

```
Nutzer klickt "Export CSV" Button
       │
       ▼
loadApps() → Array von allen Applications
       │
       ▼
appsToCsv(data):
       │ - Header: id, createdDate, company, position, ...
       │ - Escape CSV Special Chars (", \n)
       │ - Row Format: val1, val2, val3, ...
       │
       ▼
downloadCsv(filename, csvString):
       │ - Add BOM (\uFEFF) für Excel Encoding
       │ - Erstelle Blob
       │ - Generiere Download Link
       │ - Trigger <a>.click()
       │
       ▼
Browser Download Dialog
       │
       ▼
Nutzer öffnet in Excel
```

---

## 🚀 Features

### ✅ MVP Features (Aktuell)

- **[x] Bewerbung hinzufügen**: Form mit Pflichtfeldern (Unternehmen, Position) und optional (Ort, Link, Notizen, Datum)
- **[x] Status-Workflow**: Draft → Sent → Interview → Offer/Rejected
- **[x] Interview-Planung**: Datum/Zeit mit Google Calendar Integration (Web-Intent)
- **[x] Search & Filter**: Nach Unternehmen/Position suchen, nach Status filtern
- **[x] Sortierung**: Nach Erstellt-Datum, Unternehmen, Bewerbungs-Datum
- **[x] CSV-Export**: Alle Daten als Excel-kompatible CSV exportieren
- **[x] Lokale Speicherung**: LocalStorage für Datenpersistenz (kein Server nötig)
- **[x] Responsive Design**: Mobile-friendly Flexbox/Grid Layout

### 🔄 Geplante Features (Backlog)

- **[ ] Datenbank-Backend**: PostgreSQL + REST API für Multi-Device Sync
- **[ ] OAuth Google Calendar**: Automatisches Event-Erstellen (nicht nur Web-Intent)
- **[ ] Notifications**: E-Mail/Push Reminder für anstehende Interviews
- **[ ] Analytics Dashboard**: Erfolgsquote, Durchschnittliche Bewerbungs-Dauer, Status-Distribution
- **[ ] Templates**: Vordefinierte Bewerbungs-Notizen / Interview-Checklisten
- **[ ] Mobile App**: PWA (Progressive Web App) mit Offline-Unterstützung
- **[ ] Kolaboratives Tracking**: Team-Funktionen für HR / Career Coaches
- **[ ] Integration**: Linked In, Indeed, automatisches Scraping von Job-Posts

---

## 🔧 Tech-Stack Details

### Frontend
- **Vanilla JavaScript (ES6+)**
  - Modular: `app.js`, `ui.js`, `storage.js`, `validators.js`
  - Event Delegation für dynamische Button Handler
  - LocalStorage API für Datenpersistenz
- **CSS3**
  - Flexbox für Header/Footer, Grid für Karten-Layout
  - BEM-Naming Konvention für Skalierbarkeit
  - CSS Custom Properties für Farben/Spacing
- **HTML5**
  - Semantische Elemente (`<main>`, `<article>`, `<form>`)
  - Accessibility: `aria-label`, `aria-live`, `aria-modal`

### Backend (Optional, aktuell nur Static Server)
- **Node.js + Express**
  - Serve `public/` directory (statische Assets)
  - Optional: OAuth Callback Endpoint für Google Calendar (später)

### Externe APIs
- **Google Calendar API** (TEMPLATE Web Intent)
  - Kein OAuth-Token nötig für MVP
  - URL-basierte Event-Erstellung
  - Beispiel: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Interview...`

---

## 📅 Zeitplan & Meilensteine

### Phase 1: MVP  ✅
- [x] Grundstruktur (HTML + CSS)
- [x] CRUD-Operationen (Create, Read, Update, Delete)
- [x] Status-Workflow
- [x] LocalStorage Integration
- [x] Search, Filter, Sort

### Phase 2: Interview & Export  ✅
- [x] Interview DateTime Input
- [x] Google Calendar Web-Intent Integration
- [x] CSV Export mit Excel-Kompatibilität

### Phase 3: Backend & Datenbank 📋
- [ ] Node.js/Express Server Setup
- [ ] PostgreSQL Schema Design
- [ ] REST API Endpoints (GET, POST, PUT, DELETE)
- [ ] OAuth 2.0 für Google Calendar

### Phase 4: Testing & CI/CD 📋
- [ ] Playwright E2E Tests
- [ ] GitHub Actions Workflow
- [ ] Deployment (Heroku/Vercel)

### Phase 5: Polish & Produktiv  📋
- [ ] UI/UX Refinement
- [ ] Performance Optimization
- [ ] Dokumentation Finalisierung
- [ ] Produktive Veröffentlichung

---

## 🏃 Quick Start

### Installation

```bash
# Dependencies installieren
npm install

# Development Server starten
npm run dev

# Server läuft auf: http://localhost:3000
```

### Verwendung

1. **Bewerbung hinzufügen**: Button "+ Add Application" klicken
2. **Formular ausfüllen**: Pflichtfelder* ausfüllen (Unternehmen, Position)
3. **Speichern**: Button "Save" klicken
4. **Status verfolgen**: Button "Next" um Status zu erhöhen
5. **Interview planen**: Status auf "Interview" setzen, Datum/Zeit eingeben
6. **Google Calendar**: Button "Add to Google Calendar" um Event zu erstellen
7. **Exportieren**: Button "Export CSV" für Report in Excel

---

## 📂 Projektstruktur

```
project/
├── public/
│   ├── index.html              # Hauptseite, Forms, Modals
│   ├── css/
│   │   └── styles.css          # Responsive Styling
│   └── js/
│       ├── app.js              # Main Logic (CRUD, Events)
│       ├── ui.js               # Rendering (Cards, Google Cal Link)
│       ├── storage.js          # LocalStorage Interface
│       └── validators.js       # Form Validation
├── src/
│   └── server.js               # Express Server (Node.js)
├── package.json
└── README.md                    # Diese Datei
```

---

## 🏛️ Architektur-Entscheidungen (ADR Light)

### ADR-001: Vanilla JavaScript statt Framework

**Entscheidung**: Kein React/Vue/Svelte, nur Vanilla JS mit ES6+

**Begründung**:
- ✅ Schneller Einstieg, weniger Dependencies
- ✅ Einfaches Event Handling mit Delegation
- ✅ LocalStorage API ist ausreichend für MVP
- ✅ Ideal für Lernprojekt in der FH

**Trade-off**:
- Code wird bei 1000+ Zeilen schwerer zu maintainen
- Keine reaktive State-Updates (müssen manuell refreshed werden)
- Später: Migratable zu React/TypeScript wenn nötig

---

### ADR-002: LocalStorage statt Datenbank

**Entscheidung**: Daten nur im Browser speichern (LocalStorage)

**Begründung**:
- ✅ Zero Server-Kosten für MVP
- ✅ Instant Feedback (kein API-Delay)
- ✅ Funktioniert Offline
- ✅ Einfaches Setup ohne Datenbank

**Trade-off**:
- ❌ Keine Sync über mehrere Geräte
- ❌ Daten gehen verloren wenn Browser Cache gelöscht wird
- ❌ Sicherheit: Daten im LocalStorage unverschlüsselt

**Upgrade-Pfad**: PostgreSQL + REST API in Phase 3

---

### ADR-003: Google Calendar Web-Intent statt OAuth

**Entscheidung**: Kein OAuth-Flow, sondern Web-Intent Links

**Begründung**:
- ✅ Keine Credential-Verwaltung nötig
- ✅ Nutzer bleibt in Kontrolle (klickt selbst "Save")
- ✅ GDPR-konform (keine Token gespeichert)
- ✅ Schnelle Implementierung (URL-basiert)

**Trade-off**:
- ❌ Keine automatische Event-Erstellung
- ❌ Nutzer muss manuell bestätigen

**Upgrade-Pfad**: OAuth 2.0 in Phase 3 für automatisierte Events

---

### ADR-004: CSV statt Excel File (.xlsx)

**Entscheidung**: CSV-Download, nicht .xlsx (SheetJS)

**Begründung**:
- ✅ Einfach zu generieren (String-basiert)
- ✅ Excel öffnet .csv automatisch
- ✅ Keine externe Library nötig
- ✅ Kompatibel mit Google Sheets, LibreOffice

**Trade-off**:
- ❌ Formatierung (Colors, Fonts) möglich aber kompliziert
- ❌ Formeln müssen in Zellen escaped werden

**Upgrade-Pfad**: SheetJS (xlsx) für erweiterte Formatierung

---

## 🧪 Testing (Optional: Playwright)

```bash
# E2E Tests mit Playwright ausführen
npx playwright test

# Test UI im Browser öffnen
npx playwright codegen http://localhost:3000
```

**Test-Szenarien**:
- [ ] Add Application + Form Validation
- [ ] Status Progression (Draft → Sent → Interview)
- [ ] Search & Filter Functionality
- [ ] CSV Export Integrity
- [ ] Google Calendar Link Generation

---

## 📊 API-Notizen (Für zukünftige Backend-Integration)

### Application Object (Datenmodell)

```javascript
{
  id: string,                    // Unix Timestamp als ID
  company: string,               // Pflicht
  position: string,              // Pflicht
  location: string,              // Optional
  appliedDate: string,           // ISO YYYY-MM-DD
  interviewDateTime: string,     // ISO 8601 datetime
  status: enum,                  // "draft" | "sent" | "interview" | "offer" | "rejected"
  jobLink: string,               // URL optional
  notes: string                  // Beliebig lange Text-Notizen
}
```

### Zukünftige REST API (Phase 3)

```
POST   /api/applications       → Create
GET    /api/applications       → List (mit Filter/Sort)
GET    /api/applications/:id   → Detail
PUT    /api/applications/:id   → Update
DELETE /api/applications/:id   → Delete
POST   /api/applications/export → CSV Download
```

---

## 📝 Lizenz & Kontakt

**Projekt**: Bewerbung Tracker (Web App-Development)  
**Autor**: Taeid Maryam  
**Semester**: 3. Semester, WS 2025/26  
---

## 🔗 Ressourcen & Links

- [MDN Web Docs](https://developer.mozilla.org/)
- [Google Calendar API Docs](https://developers.google.com/calendar)
- [LocalStorage Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [CSV Format (RFC 4180)](https://tools.ietf.org/html/rfc4180)
- [Playwright Testing](https://playwright.dev/)

---

