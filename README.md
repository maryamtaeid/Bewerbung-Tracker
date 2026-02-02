# 📌Bewerbung Tracker – Projektüberblick


**Bewerbung Tracker** ist eine Web-Anwendung zur zentralisierten Verwaltung von Jobsuchen. Die App hilft Jobsuchenden, ihre Bewerbungen zu organisieren, den Status zu verfolgen und Interviewtermine direkt mit Google Calendar zu synchronisieren.

## Features

- **Application Form (CRUD):** Add, edit, and delete applications with key fields (company, position, link, notes).
- **Status Workflow:** Track progress with clear states (Draft → Sent → Interview → Offer / Rejected).
- **Interview Planning:** Save interview date/time and create a pre-filled Google Calendar event via Web-Intent link.
- **Live Search & Filters:** Quickly find applications by company/position and filter by status.
- **Sorting Options:** Sort applications by date (newest/oldest) or alphabetically (A–Z / Z–A).
- **CSV Export:** Export all applications to an Excel-compatible CSV file.
- **Offline-Ready Storage:** Automatically persist data in LocalStorage (no login, no database).


**Tech-Stack**: Vanilla JavaScript (ES6+), CSS3 (Flexbox/Grid), LocalStorage, Node.js + Express, Google Calendar API (Web-Intent)

---

## 📂 Ordnerstruktur

```
taeid_maryam/
├── project/                        # Hauptprojekt
│   ├── public/
│   │   ├── index.html              # Main UI + Modal Form
│   │   ├── css/
│   │   │   └── styles.css          # Responsive Styling (Flexbox/Grid)
│   │   └── js/
│   │       ├── app.js              # Main Logic (CRUD, Events, CSV)
│   │       ├── ui.js               # Card Rendering + Google Cal Link
│   │       ├── storage.js          # LocalStorage Interface
│   │       └── validators.js       # Form Validation
│   ├── src/
│   │   └── server.js               # Express.js Server
│   ├── package.json
│   └── README.md                   # Project-specific Guide (Features, How to Run/Test)
├── exercise1/                      # FH Übungen (HTML/CSS)
├── exercise2/                      # FH Übungen (JavaScript)
├── exercise3/                      # FH Übungen (PWA)
├── exercise4/                      # FH Übungen (Testing)
├── package.json
├── README.md                       # Diese Datei (Projektüberblick)
└── reflection_Taeid.md             # Reflexion (Was gelernt, Herausforderungen)
---

## 💻 Tech-Stack

| Category | Technologies/Tools | Explanation |
|---|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript (ES6+) | Builds the UI, styling, and client-side logic. Chosen for simplicity, wide browser support, and no framework dependency. |
| Backend | Node.js, Express.js | Serves static files and provides a lightweight server structure for the app. |
| Testing | Playwright, Vitest, JSDOM | Playwright is used for end-to-end UI testing (full user flows). Vitest + JSDOM enable fast tests for isolated logic when needed. |
| Tools | Git, npm | Git for version control and collaboration; npm for dependency management and running scripts (dev/test/report). |
| Storage | Browser LocalStorage | Persists application data locally in the browser, enabling offline usage without a database or authentication. |


---
### 2. Start the Server

```bash
npm run dev
```

**Server läuft auf**: `http://localhost:3000`

### 3. Open the App

Open your browser and visit: `http://localhost:3000`

---

## 🏗️ Architektur-Skizze

```
┌─────────────────────────────────────────┐
│          Nutzer (Browser)               │
├─────────────────────────────────────────┤
│  HTML (Form, Cards, Modal)              │
│  ├─ app.js (Event Handler, CRUD, CSV)  │
│  ├─ ui.js (Rendering, Google Cal Link) │
│  ├─ storage.js (LocalStorage)          │
│  └─ validators.js (Validation)         │
├─────────────────────────────────────────┤
│  LocalStorage (JSON Persistence)       │
├─────────────────────────────────────────┤
│  External APIs:                         │
│  ├─ Google Calendar (TEMPLATE Link)     │
│  └─ Browser Download (CSV Blob)        │
└─────────────────────────────────────────┘
```

**Datenpfluss**: Form Input → Validation → Save (LocalStorage) → Render (UI)

---

## 🚀 Quick Start

### 1. Installation

```bash
# Repository klonen
git clone <https://git-iit.fh-joanneum.at/msd-webapp/ws25-students/taeid_maryam>
cd taeid_maryam

# Dependencies installieren
npm install
```
### 2. Dev Server starten

```bash
npm run dev
```

**Server läuft auf**: `http://localhost:3000`

### 3. App öffnen

Öffne im Browser: `http://localhost:3000`

**Erste Schritte**:
1. Klick "+ Add Application"
2. Fülle Formular aus (Pflicht: Unternehmen, Position)
3. Klick "Save"
4. Klick "Next" um Status zu erhöhen (Draft → Sent → Interview)
5. Bei Interview: Datum/Zeit eintragen, "Add to Google Calendar" klicken
6. "Export CSV" um Daten zu exportieren

---

## 📚 Dokumentation

- **[project/README.md](project/README.md)** – Project-spezifische Features, How to Run/Test
- **[TECHNICAL.md](TECHNICAL.md)** – Technical Deep-Dive: Use-Cases, API-Design, Architecture Decisions
- **[reflection_Taeid.md](reflection_Taeid.md)** – Reflexion: Was gelernt, Herausforderungen, Nächste Schritte

---

## 🎓 Lernziele

✅ **Frontend**: Vanilla JavaScript, Event Handling, DOM Manipulation, CSS3  
✅ **Web APIs**: LocalStorage, Google Calendar, CSV Download  
✅ **Software Engineering**: CRUD, Data Validation, Component Architecture  
✅ **DevOps**: Git, Node.js, npm, Express Server
