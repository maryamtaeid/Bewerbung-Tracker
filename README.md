cat > README.md <<'EOF'
# Bewerbung Tracker

A web application for managing job applications in one place.

The project includes an AI-supported Job Search Assistant that uses an external job API and skill-based matching to recommend suitable job offers.

---

## Features

### Application Tracker

- Add new job applications
- Edit existing applications
- Track application status
- Search applications by company, position, or notes
- Filter applications by status
- Filter applications by company
- Sort applications by creation date, company name, or applied date
- Store application data in LocalStorage
- Export an application report

### AI Job Search Assistant

The project includes a KI-gestützte Erweiterung: Jobsuche mit externer API.

The assistant can:

- Search real job offers using the Adzuna Job Search API
- Search jobs in Austria or across selected European countries
- Search by keyword and location
- Filter for remote-related jobs
- Compare job descriptions with the user’s entered skills
- Calculate a match score
- Show an AI-style assessment
- Show matched and missing skills
- Give a short recommendation for each job
- Open the original job advertisement
- Import a selected job into the application tracker

---

## AI-Supported Job Search Concept

The AI Job Search Assistant combines three main parts:

```text
External Job API
        ↓
Skill-Based Matching Algorithm
        ↓
Ranked Job Recommendations
```

The system fetches job offers from an external API and analyzes the job title, company name, location, and description.

It compares this information with the user’s entered skills and calculates a match score.

Example:

```text
User skills:
Java, SQL, Git, HTML, CSS

Job description:
Looking for a developer with Java, SQL, and Git experience.

Result:
Matched skills: Java, SQL, Git
Missing skills: HTML, CSS
Match score: 60%
AI assessment: Medium match
```

This makes the job search process more intelligent and personalized.

---

## Technology Stack

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- Adzuna Job Search API
- LocalStorage
- Git / GitHub

---

## Project Structure

```text
project/
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── images/
│   │   └── hero.jpg
│   ├── js/
│   │   ├── app.js
│   │   └── jobAssistant.js
│   └── index.html
├── src/
│   └── server.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Installation

Clone or download the project and open the project folder in VS Code.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in the browser:

```text
http://localhost:3000
```

Important:

The project must be opened through the Express server on port `3000`.

Do not use Live Server on port `5500`, because the AI Job Search Assistant needs the backend API route:

```text
/api/jobs/search
```

---

## Environment Variables

The project uses the Adzuna API.

API credentials must be stored in a `.env` file.

Create a `.env` file in the project root:

```env
ADZUNA_APP_ID=your_app_id_here
ADZUNA_APP_KEY=your_app_key_here
ADZUNA_DEFAULT_COUNTRY=at
ADZUNA_EU_COUNTRIES=at,de,ch,nl,fr,gb
```

Do not commit the `.env` file to GitHub.

The `.gitignore` file should contain:

```gitignore
.env
```

---

## Adzuna Search Scope

The assistant supports two search scopes.

### Austria

Searches only Austrian job offers.

```text
scope=austria
```

Default country:

```text
at
```

### Europe

Searches multiple European job markets by sending requests to several country-specific Adzuna endpoints and merging the results.

Default European countries:

```text
at,de,ch,nl,fr,gb
```

This makes it possible to search jobs in Austria, Germany, Switzerland, the Netherlands, France, and the United Kingdom.

---

## Backend API Route

The backend provides this route:

```text
GET /api/jobs/search
```

Example for Austria:

```text
/api/jobs/search?keyword=developer&location=Graz&scope=austria
```

Example for Europe:

```text
/api/jobs/search?keyword=developer&location=Berlin&scope=europe
```

The backend sends the request to Adzuna, normalizes the job data, and returns it to the frontend.

Returned job format:

```js
{
  title: "Software Developer",
  company_name: "Example Company",
  location: "Graz, Austria",
  description: "Job description text...",
  url: "https://...",
  country: "at"
}
```

---

## AI Matching Logic

The AI Job Search Assistant uses a transparent skill-based matching algorithm.

The user enters skills such as:

```text
Java, SQL, Git, HTML, CSS
```

The system checks whether these skills appear in:

- Job title
- Company name
- Location
- Job description

Then it calculates:

```text
match score = matched skills / entered skills * 100
```

The assistant also generates:

- AI assessment
- Matched skills
- Missing skills
- Recommendation

Example output:

```text
AI assessment: Medium match
Matched skills: Java, SQL, Git
Missing skills: HTML, CSS
Recommendation: This job could be relevant, but some important skills are missing.
```

---

## How to Use the Application

1. Start the server with:

```bash
npm run dev
```

2. Open:

```text
http://localhost:3000
```

3. Use the AI Job Search Assistant:

```text
Keyword: developer
Location: Graz
Scope: Austria
Skills: Java, SQL, Git
```

4. Click:

```text
Search Jobs
```

5. The assistant shows ranked job results with match scores and recommendations.

6. The user can open the original job advertisement or add the job to the tracker.

---

## Example Searches

### Austria

```text
Keyword: developer
Location: Graz
Scope: Austria
Skills: Java, SQL, Git
```

### Europe

```text
Keyword: developer
Location: Berlin
Scope: Europe
Skills: Java, SQL, Git
```

### Remote Jobs

```text
Keyword: software engineer
Location:
Scope: Europe
Skills: JavaScript, React, Node.js
Remote only: checked
```

---

## Security Notes

API keys are stored in `.env`.

The `.env` file must not be pushed to GitHub.

Good:

```text
.env is ignored by Git
```

Bad:

```text
.env is committed to GitHub
```

---

## Current Status

Implemented:

- Application tracker
- Search, filter, sort
- LocalStorage persistence
- Export report
- AI Job Search Assistant
- Adzuna API integration
- Austria / Europe search scope
- Skill-based job matching
- Match score calculation
- AI assessment and recommendation
- Remote-related filtering
- External job opening
- Import job into tracker form

---

## Future Improvements

Possible future improvements:

- Add real LLM-based job analysis
- Generate a personalized cover letter
- Suggest missing skills to learn
- Save favorite job offers
- Add pagination for more job results
- Add salary information if available
- Add better country selection
- Add user profile storage for reusable skills
- Add authentication and database storage

---

## Project Goal

The goal of this project is to extend a traditional job application tracker with an AI-supported job search feature.

Instead of only storing applications manually, the system helps users discover relevant job offers, evaluate them based on their skills, and manage them inside the same application.
EOF