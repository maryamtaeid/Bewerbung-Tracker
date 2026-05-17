cat > PROJECT_GUIDE.md <<'EOF'
# Bewerbung Tracker – Project Guide

## 🎯 Project Goals

The goal of this project is to develop a simple web application for managing job applications.

The project was later extended with an AI-supported Job Search Assistant. This assistant uses an external job-search API and a transparent skill-based matching algorithm to help users find suitable job offers and evaluate them based on their skills.

### Main goals

- Central management of job applications
- Clear application status workflow: Draft → Sent → Interview → Offer / Rejected
- Support for interview planning
- Export of application data for external analysis
- Browser-based persistence using LocalStorage
- AI-supported job search using an external API
- Personalized job recommendations based on user skills

---

## ✅ Features

| Feature | Description |
|---|---|
| Add application | Create a new application with required and optional fields |
| Edit application | Update existing applications |
| Delete application | Remove applications with a confirmation dialog |
| Status workflow | Move applications from Draft to Sent, Interview, Offer, or Rejected |
| Interview date | Store date and time for interviews |
| Google Calendar | Add interview appointments through a Google Calendar web intent |
| Search and filter | Filter applications by company, status, and text |
| Sorting | Sort applications alphabetically or by date |
| CSV export | Export applications as an Excel-compatible CSV file |
| LocalStorage | Store data persistently in the browser |
| AI Job Search Assistant | Search external jobs and rank them based on user skills |
| Adzuna API integration | Search real job offers in Austria or selected European countries |
| Skill matching | Compare job descriptions with user-entered skills |
| Match score | Calculate a percentage-based job match score |
| AI assessment | Show matched skills, missing skills, and a short recommendation |

---

## 🤖 AI-Supported Extension: Job Search with External API

The project includes a KI-gestützte Erweiterung: Jobsuche mit externer API.

The AI Job Search Assistant allows users to search real job advertisements and analyze them based on their personal skills.

### What the assistant does

- Searches job offers using the Adzuna Job Search API
- Supports job search in Austria and selected European countries
- Allows keyword-based search
- Allows location-based search
- Supports optional remote-related filtering
- Compares job descriptions with the user’s entered skills
- Calculates a match score
- Shows an AI-style assessment
- Shows matched and missing skills
- Gives a short recommendation for each job
- Allows users to open the original job advertisement
- Allows users to import a selected job into the Bewerbung Tracker

---

## 🧠 AI Job Search Concept

The AI assistant is based on a transparent rule-based matching approach.

```text
External Job API
        ↓
Job Data Normalization
        ↓
Skill-Based Matching Algorithm
        ↓
Ranked Job Recommendations
```

The backend fetches job offers from Adzuna and normalizes the returned job data.  
The frontend then compares the job information with the user’s skills.

The following job fields are analyzed:

- Job title
- Company name
- Location
- Job description

The user enters skills such as:

```text
Java, SQL, Git, HTML, CSS
```

The system checks how many of these skills appear in the job information and calculates a match score:

```text
match score = matched skills / entered skills * 100
```

Example:

```text
User skills:
Java, SQL, Git, HTML, CSS

Job description:
We are looking for a developer with Java, SQL, and Git experience.

Result:
Matched skills: Java, SQL, Git
Missing skills: HTML, CSS
Match score: 60%
AI assessment: Medium match
Recommendation: This job could be relevant, but some important skills are missing.
```

This makes the job search process more personalized and more useful than a simple keyword search.

---

## 🚀 How to Run

### Requirements

- Node.js LTS
- npm
- Adzuna API credentials

### Start locally

Install dependencies:

```bash
npm install
```

Start the Express server:

```bash
npm run dev
```

Open the application in the browser:

```text
http://localhost:3000
```

Important:

The project must be opened through the Express server on port `3000`.

Do not use Live Server on port `5500`, because the AI Job Search Assistant needs the backend route:

```text
/api/jobs/search
```

Live Server only serves static frontend files.  
The AI assistant requires the Express backend.

---

## 🔐 Environment Variables

The project uses the Adzuna Job Search API.

API credentials must be stored in a `.env` file in the project root.

Example `.env` file:

```env
ADZUNA_APP_ID=your_app_id_here
ADZUNA_APP_KEY=your_app_key_here
ADZUNA_DEFAULT_COUNTRY=at
ADZUNA_EU_COUNTRIES=at,de,ch,nl,fr,gb
```

The `.env` file must not be committed to GitHub.

The `.gitignore` file should contain:

```gitignore
.env
```

---

## 🌍 Adzuna Search Scope

The AI Job Search Assistant supports two search scopes.

### Austria

Searches only Austrian job offers.

```text
scope=austria
```

Default country code:

```text
at
```

Example:

```text
/api/jobs/search?keyword=developer&location=Graz&scope=austria
```

### Europe

Searches multiple European job markets by sending requests to several country-specific Adzuna endpoints and merging the results.

Default European countries:

```text
at,de,ch,nl,fr,gb
```

This makes it possible to search job offers in:

- Austria
- Germany
- Switzerland
- Netherlands
- France
- United Kingdom

Example:

```text
/api/jobs/search?keyword=developer&location=Berlin&scope=europe
```

---

## 🔌 Backend API Route

The backend provides the following route:

```text
GET /api/jobs/search
```

### Query parameters

| Parameter | Example | Description |
|---|---|---|
| keyword | developer | Job title or keyword |
| location | Graz | Search location |
| scope | austria / europe | Search only Austria or multiple European countries |
| remote | true / false | Optional remote-related filtering |

### Example request

```text
/api/jobs/search?keyword=developer&location=Graz&scope=austria
```

### Example response format

```js
{
  jobs: [
    {
      title: "Software Developer",
      company_name: "Example Company",
      location: "Graz, Austria",
      description: "Job description text...",
      url: "https://...",
      remote: false,
      country: "at"
    }
  ],
  source: "Adzuna",
  scope: "austria",
  countries: ["at"]
}
```

The backend hides the API credentials and keeps the frontend independent from the external API structure.

---

## 🧪 How to Test

### Manual test: Application Tracker

- Create a new application
- Check required field validation
- Edit an existing application
- Change application status
- Set interview date and time
- Open the Google Calendar link
- Export applications as CSV
- Reload the page and check that data is still stored

### Manual test: AI Job Search Assistant

Open:

```text
http://localhost:3000
```

Test Austria search:

```text
Keyword: developer
Location: Graz
Scope: Austria
Skills: Java, SQL, Git
```

Test Europe search:

```text
Keyword: developer
Location: Berlin
Scope: Europe
Skills: Java, SQL, Git
```

Test remote search:

```text
Keyword: software engineer
Location:
Scope: Europe
Skills: JavaScript, React, Node.js
Remote only: checked
```

Expected result:

- Job cards are displayed
- Each job has a match score
- Each job has an AI assessment
- Matched skills are shown
- Missing skills are shown
- A recommendation is shown
- The original job can be opened

---

## 🎯 Use Cases

| Use Case | Description |
|---|---|
| Create application | User creates a new job application through the form |
| Track status | User updates the application status step by step |
| Plan interview | User stores date and time for an interview |
| Calendar entry | User opens a prefilled Google Calendar appointment |
| Keep overview | User uses search, filter, and sorting |
| Export data | User exports applications as CSV |
| Search external jobs | User searches real job advertisements with the AI assistant |
| Evaluate job fit | System compares job descriptions with user skills |
| Import job | User imports a selected job into the tracker |

---

## 📦 Data Model

### Application object

```js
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
```

### Normalized external job object

```js
{
  title: "Software Developer",
  company_name: "Example Company",
  location: "Graz, Austria",
  description: "Job description text...",
  url: "https://...",
  remote: false,
  country: "at"
}
```

---

## 🏛️ Architecture Decisions

### ADR-001: Vanilla JavaScript

Decision:

No frontend framework such as React or Vue is used.

Reason:

- Focus on web development fundamentals
- Fewer dependencies
- Easier debugging
- Suitable for a small educational project

---

### ADR-002: LocalStorage

Decision:

Application data is stored in the browser using LocalStorage.

Reason:

- Works offline
- No database required
- Fast implementation
- Simple for a student project

---

### ADR-003: Google Calendar Web Intent

Decision:

Google Calendar integration is implemented through a web intent link instead of OAuth.

Reason:

- No token handling required
- No user authentication required
- User confirms the calendar entry manually
- More privacy-friendly for a small project

---

### ADR-004: CSV Export

Decision:

Application data is exported as CSV instead of XLSX.

Reason:

- Excel-compatible
- No external library required
- Easy to generate in the browser

---

### ADR-005: Adzuna API for External Job Search

Decision:

Adzuna is used as the external job search API.

Reason:

- Provides real job offers
- Supports country-specific job searches
- Works for Austria
- Can also be used for multiple European countries
- API credentials can be safely stored on the backend side

---

### ADR-006: Skill-Based Matching Instead of Full LLM

Decision:

The current AI assistant uses a transparent skill-based matching algorithm instead of a large language model.

Reason:

- Easy to explain in the project presentation
- No additional LLM costs
- No sensitive user data sent to an LLM
- Deterministic and understandable results
- Suitable for an educational MVP

A future version could use a real LLM for deeper job analysis or cover letter generation.

---

## 📅 Focus Area 1: Interview Planning with Google Calendar

### Motivation

Job applications can become difficult to manage, especially when interviews start.  
A quick way to transfer interview appointments into a calendar helps reduce stress and prevents forgotten appointments.

### Benefit

With one click, a prefilled appointment is opened in Google Calendar.  
The title, date, time, details, and optional location are automatically prepared.

### Technical implementation

- The interview date and time are stored in the application object as `interviewDateTime`.
- When the status is `interview`, a button for Google Calendar is shown.
- The button creates a Google Calendar web intent link.
- The link includes:
  - `text`: interview title
  - `dates`: start and end time
  - `details`: notes and job link
  - `location`: optional location
- The link is opened in a new browser tab using `window.open(...)`.

### Why this solution?

- Web intent instead of OAuth
- No token management
- Faster MVP implementation
- User confirms the appointment manually
- Transparent and privacy-friendly

### Demo steps

1. Create an application
2. Set status to Interview
3. Add interview date and time
4. Click Add to Google Calendar
5. Google Calendar opens with a prefilled appointment

---

## 📤 Focus Area 2: CSV Export for Analysis

### Motivation

Users may want to analyze their applications in Excel or Google Sheets.  
For example, they may want to see how many applications were sent per month or how many are still open.

### Benefit

The export feature provides a simple backup and analysis option without requiring a backend.

### Technical implementation

- Stored applications are converted into CSV rows.
- Special characters are escaped correctly.
- The file is downloaded in the browser using `Blob` and a temporary `<a download>` link.
- A UTF-8 BOM can be used so Excel recognizes special characters correctly.

### Why CSV?

- Excel-compatible
- No external library needed
- Easy to generate
- Good enough for a project MVP

### Demo steps

1. Create several applications
2. Click Export Report
3. Open the CSV file in Excel
4. Check that the data is displayed in columns

---

## 🤖 Focus Area 3: AI Job Search Assistant

### Motivation

A traditional application tracker only stores jobs that the user already found manually.  
The AI Job Search Assistant extends the project by helping users discover new job offers and evaluate whether they fit their skills.

### Benefit

The user can search external job offers, receive ranked recommendations, and directly import interesting jobs into the tracker.

### Technical implementation

- The frontend sends a request to the backend route `/api/jobs/search`.
- The backend sends the request to Adzuna.
- API credentials are read from the `.env` file.
- Returned jobs are normalized into a common format.
- The frontend calculates a skill-based match score.
- Jobs are sorted by match score.
- Each job card shows:
  - Job title
  - Company
  - Location
  - Match score
  - AI assessment
  - Matched skills
  - Missing skills
  - Recommendation
  - Link to original job offer
  - Button to import the job into the tracker

### Demo steps

1. Start the server with `npm run dev`
2. Open `http://localhost:3000`
3. Enter a keyword, for example `developer`
4. Enter a location, for example `Graz`
5. Select Austria or Europe
6. Enter skills, for example `Java, SQL, Git`
7. Click Search Jobs
8. Review ranked job results and AI assessments

---

## 🎥 Demo and Screenshots

### First steps

1. Click + Add Application
2. Fill out the form
3. Click Save
4. Click Next to move the status forward
5. For interviews, enter date and time
6. Click Add to Google Calendar
7. Click Export Report to export CSV data
8. Use the AI Job Search Assistant to search external jobs

### Demo GIF

![Demo Bewerbung Tracker](public/images/Animation.gif)

### Screenshots

#### Main View

![Main View](public/images/main-view.png)

#### Add / Edit Modal

![Add/Edit Modal](public/images/add-edit-modal.png)

#### Interview + Google Calendar

![Interview + Calendar](public/images/interview-calendar.png)

#### CSV Export

![CSV Export](public/images/csv-export-excel.png)

---

## ✅ Current Status

Implemented:

- Application tracker
- Add, edit, and delete applications
- Status workflow
- Interview date handling
- Google Calendar web intent
- Search, filter, and sort
- LocalStorage persistence
- CSV export
- Express server
- AI Job Search Assistant
- Adzuna API integration
- Austria / Europe search scope
- Skill-based job matching
- Match score calculation
- AI assessment and recommendation
- Remote-related filtering
- Import job into tracker form

---

## 🔮 Future Improvements

Possible future improvements:

- Add real LLM-based job analysis
- Generate personalized cover letters
- Suggest missing skills to learn
- Add salary information if available
- Add more country options
- Add pagination for more job results
- Save favorite job offers
- Store a reusable user skill profile
- Add authentication
- Replace LocalStorage with a database
- Add a REST API for applications
- Add deployment to a cloud platform

---

## 🧩 Optional Future REST API

The current application mainly stores data in LocalStorage.  
A future version could implement a backend REST API.

Planned endpoints:

```text
GET    /api/applications
POST   /api/applications
PUT    /api/applications/:id
DELETE /api/applications/:id
POST   /api/applications/export
```

---

## 🎓 Project Summary

This project started as a browser-based Bewerbung Tracker for managing job applications.

It was extended with an AI-supported job search feature that uses an external API and a transparent skill-matching algorithm.

The final system allows users to:

- Manage applications
- Track interview progress
- Export data
- Search real job offers
- Analyze job fit based on skills
- Receive ranked job recommendations

This makes the application more useful than a simple tracker and demonstrates how external APIs and AI-style logic can be integrated into a web application.
