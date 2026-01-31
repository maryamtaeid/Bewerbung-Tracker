# Bewerbung Tracker – Projektüberblick

## 📌 Projekt-Pitch 

**Bewerbung Tracker** ist eine Web-Anwendung zur zentralisierten Verwaltung von Jobsuchen. Die App hilft Jobsuchenden, ihre Bewerbungen zu organisieren, den Status zu verfolgen und Interviewtermine direkt mit Google Calendar zu synchronisieren.

**Features**: CRUD-Operationen, Status-Workflow, Interview-Planung mit Google Calendar, CSV-Export, Live-Search/Filter/Sortierung, Offline-Ready (LocalStorage)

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
```

---

## 💻 Tech-Stack

| Schicht | Technologie | Grund |
|---------|------------|-------|
| **Frontend** | Vanilla JavaScript (ES6+) | Schnell, einfach, keine Dependencies |
| **Styling** | CSS3 (Flexbox/Grid) | Responsive Design, semantisches CSS (BEM) |
| **Storage** | LocalStorage (Browser) | Keine DB nötig, Offline-Ready |
| **Backend** | Node.js + Express | Statische Assets + zukünftige OAuth |
| **Kalender** | Google Calendar API (Web-Intent) | Nutzer-kontrolliert, GDPR-konform |
| **Export** | CSV (JavaScript) | Excel-kompatibel, keine externe Lib |

---

## 🚀 Quick Start

### 1. Installation

```bash
# Repository klonen
git clone <repo-url>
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

## ✅ Features (MVP)

- ✅ **CRUD**: Add, Edit, Delete Bewerbungen
- ✅ **Status-Workflow**: Draft → Sent → Interview → Offer/Rejected
- ✅ **Interview-Planung**: DateTime + Google Calendar Integration
- ✅ **Search & Filter**: Nach Firma, Position, Status, Firma-Liste
- ✅ **Sortierung**: Nach Datum, Firma (A-Z/Z-A), Bewerbungs-Datum
- ✅ **CSV-Export**: Alle Daten in Excel exportieren
- ✅ **Responsive Design**: Mobile-friendly
- ✅ **LocalStorage**: Offline-Ready, kein Login nötig

---

## 🚀 Quick Start

### 1. Installation

```bash
# Repository klonen
git clone <repo-url>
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

## Suggestions for a good README

Every project is different, so consider which of these sections apply to yours. The sections used in the template are suggestions for most open source projects. Also keep in mind that while a README can be too long and detailed, too long is better than too short. If you think your README is too long, consider utilizing another form of documentation rather than cutting out information.

## Name
Choose a self-explaining name for your project.

## Description
Let people know what your project can do specifically. Provide context and add a link to any reference visitors might be unfamiliar with. A list of Features or a Background subsection can also be added here. If there are alternatives to your project, this is a good place to list differentiating factors.

## Badges
On some READMEs, you may see small images that convey metadata, such as whether or not all the tests are passing for the project. You can use Shields to add some to your README. Many services also have instructions for adding a badge.

## Visuals
Depending on what you are making, it can be a good idea to include screenshots or even a video (you'll frequently see GIFs rather than actual videos). Tools like ttygif can help, but check out Asciinema for a more sophisticated method.

## Installation
Within a particular ecosystem, there may be a common way of installing things, such as using Yarn, NuGet, or Homebrew. However, consider the possibility that whoever is reading your README is a novice and would like more guidance. Listing specific steps helps remove ambiguity and gets people to using your project as quickly as possible. If it only runs in a specific context like a particular programming language version or operating system or has dependencies that have to be installed manually, also add a Requirements subsection.

## Usage
Use examples liberally, and show the expected output if you can. It's helpful to have inline the smallest example of usage that you can demonstrate, while providing links to more sophisticated examples if they are too long to reasonably include in the README.

## Support
Tell people where they can go to for help. It can be any combination of an issue tracker, a chat room, an email address, etc.

## Roadmap
If you have ideas for releases in the future, it is a good idea to list them in the README.

## Contributing
State if you are open to contributions and what your requirements are for accepting them.

For people who want to make changes to your project, it's helpful to have some documentation on how to get started. Perhaps there is a script that they should run or some environment variables that they need to set. Make these steps explicit. These instructions could also be useful to your future self.

You can also document commands to lint the code or run tests. These steps help to ensure high code quality and reduce the likelihood that the changes inadvertently break something. Having instructions for running tests is especially helpful if it requires external setup, such as starting a Selenium server for testing in a browser.

## Authors and acknowledgment
Show your appreciation to those who have contributed to the project.

## License
For open source projects, say how it is licensed.

## Project status
If you have run out of energy or time for your project, put a note at the top of the README saying that development has slowed down or stopped completely. Someone may choose to fork your project or volunteer to step in as a maintainer or owner, allowing your project to keep going. You can also make an explicit request for maintainers.
