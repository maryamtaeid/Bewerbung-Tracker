// This file controls the AI Job Search Assistant section.
// It fetches external jobs from the backend, calculates a simple skill-based match score,
// shows ranked job cards, and allows the user to import a job into the tracker form.

// Remove HTML tags and normalize text for matching.
function normalizeText(text = "") {
  return String(text)
    .replace(/<[^>]*>/g, " ")
    .toLowerCase()
    .trim();
}

// Escape text before inserting it into HTML.
// This helps avoid rendering unwanted HTML from external job descriptions.
function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Convert the user's skill input into a clean array.
// Example: "Java, SQL, Git" becomes ["java", "sql", "git"].
function parseSkills(userSkills) {
  return String(userSkills)
    .split(",")
    .map((skill) => skill.trim().toLowerCase())
    .filter(Boolean);
}

// Calculate a simple match score based on how many user skills appear in the job text.
function calculateMatchScore(job, userSkills) {
  const skills = parseSkills(userSkills);

  if (skills.length === 0) {
    return 0;
  }

  const jobText = normalizeText(
    `${job.title || ""} ${job.company_name || ""} ${job.location || ""} ${job.description || ""}`
  );

  const matchedSkills = skills.filter((skill) => jobText.includes(skill));

  return Math.round((matchedSkills.length / skills.length) * 100);
}

// Create a short explanation for the match score.
function getMatchExplanation(job, userSkills) {
  const skills = parseSkills(userSkills);

  if (skills.length === 0) {
    return "Add your skills to get a better match explanation.";
  }

  const jobText = normalizeText(
    `${job.title || ""} ${job.company_name || ""} ${job.location || ""} ${job.description || ""}`
  );

  const matchedSkills = skills.filter((skill) => jobText.includes(skill));

  if (matchedSkills.length === 0) {
    return "No direct skill match was found, but the job may still be relevant.";
  }

  return `Matched skills: ${matchedSkills.join(", ")}`;
}

// Insert the selected job into the existing application form.
function addJobToTracker(job) {
  const openAddBtn = document.getElementById("openAddBtn");

  if (openAddBtn) {
    openAddBtn.click();
  }

  const companyInput = document.getElementById("company");
  const positionInput = document.getElementById("position");
  const locationInput = document.getElementById("location");
  const jobLinkInput = document.getElementById("jobLink");
  const statusInput = document.getElementById("status");
  const notesInput = document.getElementById("notes");

  if (companyInput) companyInput.value = job.company_name || "";
  if (positionInput) positionInput.value = job.title || "";
  if (locationInput) locationInput.value = job.location || "";
  if (jobLinkInput) jobLinkInput.value = job.url || "";
  if (statusInput) statusInput.value = "draft";

  if (notesInput) {
    notesInput.value =
      `Imported from AI Job Search Assistant.\n\n` +
      `Source: External Job API\n\n` +
      `Job description:\n${normalizeText(job.description || "")}`;
  }
}

// Render ranked job results in the page.
function renderJobs(jobs, userSkills) {
  const resultsContainer = document.getElementById("jobResults");
  const statusBox = document.getElementById("jobSearchStatus");

  if (!resultsContainer) return;

  resultsContainer.innerHTML = "";

  if (!jobs.length) {
    if (statusBox) {
      statusBox.textContent = "No matching jobs found.";
    }
    return;
  }

  const rankedJobs = jobs
    .map((job) => ({
      ...job,
      matchScore: calculateMatchScore(job, userSkills),
      explanation: getMatchExplanation(job, userSkills)
    }))
    .sort((a, b) => b.matchScore - a.matchScore);

  if (statusBox) {
    statusBox.textContent = `${rankedJobs.length} job result(s) found.`;
  }

  rankedJobs.forEach((job) => {
    const card = document.createElement("article");
    card.className = "job-card";

    card.innerHTML = `
      <div class="job-card__header">
        <div>
          <h3 class="job-card__title">${escapeHtml(job.title || "Unknown position")}</h3>
          <p class="job-card__meta">
            ${escapeHtml(job.company_name || "Unknown company")} •
            ${escapeHtml(job.location || "Location not specified")}
          </p>
        </div>

        <span class="job-card__score">${job.matchScore}% match</span>
      </div>

      <p class="job-card__explanation">${escapeHtml(job.explanation)}</p>

      <div class="job-card__actions">
        <a class="btn btn--small" href="${escapeHtml(job.url || "#")}" target="_blank" rel="noopener noreferrer">
          Open Job
        </a>

        <button class="btn btn--small btn--primary" type="button">
          Add to Tracker
        </button>
      </div>
    `;

    const addButton = card.querySelector("button");

    addButton.addEventListener("click", () => {
      addJobToTracker(job);
    });

    resultsContainer.appendChild(card);
  });
}

// Fetch jobs from the backend API route.
async function searchJobs() {
  const keywordInput = document.getElementById("jobKeyword");
  const locationInput = document.getElementById("jobLocation");
  const skillsInput = document.getElementById("userSkills");
  const remoteCheckbox = document.getElementById("remoteOnly");
  const statusBox = document.getElementById("jobSearchStatus");
  const resultsContainer = document.getElementById("jobResults");

  const keyword = keywordInput?.value.trim() || "";
  const location = locationInput?.value.trim() || "";
  const skills = skillsInput?.value.trim() || "";
  const remote = remoteCheckbox?.checked || false;

  if (statusBox) {
    statusBox.textContent = "Searching external jobs...";
  }

  if (resultsContainer) {
    resultsContainer.innerHTML = "";
  }

  const params = new URLSearchParams({
    keyword,
    location,
    remote: String(remote)
  });

  try {
    const response = await fetch(`/api/jobs/search?${params.toString()}`);

    if (!response.ok) {
      throw new Error("Job search request failed.");
    }

    const data = await response.json();

    renderJobs(data.jobs || [], skills);
  } catch (error) {
    console.error("Job search error:", error);

    if (statusBox) {
      statusBox.textContent = "Could not load jobs. Please try again later.";
    }
  }
}

// Connect the Search Jobs button after the page is loaded.
document.addEventListener("DOMContentLoaded", () => {
  const searchButton = document.getElementById("searchJobsBtn");

  if (!searchButton) return;

  searchButton.addEventListener("click", searchJobs);
});