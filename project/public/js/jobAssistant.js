// This file controls the AI Job Search Assistant section.
// It fetches external jobs from the backend, analyzes them based on user skills,
// ranks the results, and explains why each job may or may not be suitable.

// Remove HTML tags and normalize text for matching.
function normalizeText(text = "") {
  return String(text)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
}

// Escape text before inserting it into HTML.
// This prevents external job descriptions from being rendered as HTML.
function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Convert user skill input into a clean array.
// Example: "Java, SQL, Git" becomes ["java", "sql", "git"].
function parseSkills(userSkills) {
  return String(userSkills)
    .split(",")
    .map((skill) => skill.trim().toLowerCase())
    .filter(Boolean);
}

// Analyze how well a job matches the user's skills.
function analyzeJobMatch(job, userSkills) {
  const skills = parseSkills(userSkills);

  const jobText = normalizeText(
    `${job.title || ""} ${job.company_name || ""} ${job.location || ""} ${job.description || ""}`
  );

  const matchedSkills = skills.filter((skill) => jobText.includes(skill));
  const missingSkills = skills.filter((skill) => !jobText.includes(skill));

  let score = 0;

  if (skills.length > 0) {
    score = Math.round((matchedSkills.length / skills.length) * 100);
  }

  let level = "Low match";
  let recommendation = "This job may be less relevant based on the entered skills.";

  if (score >= 70) {
    level = "Strong match";
    recommendation = "This job looks highly relevant because many of your skills appear in the job description.";
  } else if (score >= 40) {
    level = "Medium match";
    recommendation = "This job could be relevant, but some important skills are missing.";
  } else if (score > 0) {
    level = "Low match";
    recommendation = "Only a few of your skills were found in this job description.";
  } else if (skills.length === 0) {
    level = "No skill profile";
    recommendation = "Add your skills to receive a better AI-based job ranking.";
  }

  return {
    score,
    level,
    matchedSkills,
    missingSkills,
    recommendation
  };
}

// Insert a selected job into the existing application form.
// This is optional, but it connects the AI Assistant with the Bewerbung Tracker.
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

// Render analyzed and ranked job results.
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

  const analyzedJobs = jobs
    .map((job) => {
      const analysis = analyzeJobMatch(job, userSkills);

      return {
        ...job,
        analysis
      };
    })
    .sort((a, b) => b.analysis.score - a.analysis.score);

  if (statusBox) {
    statusBox.textContent = `${analyzedJobs.length} job result(s) analyzed and ranked.`;
  }

  analyzedJobs.forEach((job) => {
    const card = document.createElement("article");
    card.className = "job-card";

    const matchedText =
      job.analysis.matchedSkills.length > 0
        ? job.analysis.matchedSkills.join(", ")
        : "No direct skill match";

    const missingText =
      job.analysis.missingSkills.length > 0
        ? job.analysis.missingSkills.join(", ")
        : "No missing entered skills";

    card.innerHTML = `
      <div class="job-card__header">
        <div>
          <h3 class="job-card__title">${escapeHtml(job.title || "Unknown position")}</h3>
          <p class="job-card__meta">
            ${escapeHtml(job.company_name || "Unknown company")} •
            ${escapeHtml(job.location || "Location not specified")}
          </p>
        </div>

        <span class="job-card__score">${job.analysis.score}% match</span>
      </div>

      <div class="job-card__analysis">
        <p><strong>AI assessment:</strong> ${escapeHtml(job.analysis.level)}</p>
        <p><strong>Matched skills:</strong> ${escapeHtml(matchedText)}</p>
        <p><strong>Missing skills:</strong> ${escapeHtml(missingText)}</p>
        <p><strong>Recommendation:</strong> ${escapeHtml(job.analysis.recommendation)}</p>
      </div>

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

  // Read the selected search scope from the dropdown.
  // Possible values: "austria" or "europe".
  const searchScopeInput = document.getElementById("searchScope");

  const statusBox = document.getElementById("jobSearchStatus");
  const resultsContainer = document.getElementById("jobResults");

  const keyword = keywordInput?.value.trim() || "";
  const location = locationInput?.value.trim() || "";
  const skills = skillsInput?.value.trim() || "";
  const remote = remoteCheckbox?.checked || false;

  // Default search scope is Austria if the dropdown is not found.
  const scope = searchScopeInput?.value || "austria";

  if (statusBox) {
    statusBox.textContent = "Searching external jobs and analyzing matches...";
  }

  if (resultsContainer) {
    resultsContainer.innerHTML = "";
  }

  // Send keyword, location, remote option, and search scope to the backend.
  const params = new URLSearchParams({
    keyword,
    location,
    remote: String(remote),
    scope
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