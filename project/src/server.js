import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

// Convert the current module URL to a normal file path.
// This is needed because this project uses ES modules.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Allow the server to read JSON request bodies.
app.use(express.json());

// Serve static frontend files from the public folder.
app.use(express.static(path.join(__dirname, "..", "public")));

// Redirect the root URL to the main HTML page.
app.get("/", (req, res) => {
  res.redirect("/index.html");
});

// Convert Adzuna job objects into the same format used by the frontend.
// This keeps the frontend independent from the external API structure.
function normalizeAdzunaJob(job, countryCode) {
  return {
    title: job.title || "Unknown position",
    company_name: job.company?.display_name || "Unknown company",
    location: job.location?.display_name || "Location not specified",
    description: job.description || "",
    url: job.redirect_url || "",
    remote: false,
    country: countryCode
  };
}

// Fetch jobs from one Adzuna country endpoint.
async function fetchAdzunaJobsForCountry({
  countryCode,
  appId,
  appKey,
  keywordValue,
  locationValue,
  resultsPerCountry
}) {
  const apiUrl = new URL(
    `https://api.adzuna.com/v1/api/jobs/${countryCode}/search/1`
  );

  apiUrl.searchParams.set("app_id", appId);
  apiUrl.searchParams.set("app_key", appKey);
  apiUrl.searchParams.set("results_per_page", String(resultsPerCountry));

  if (keywordValue) {
    apiUrl.searchParams.set("what", keywordValue);
  }

  if (locationValue) {
    apiUrl.searchParams.set("where", locationValue);
  }

  const response = await fetch(apiUrl);

  if (!response.ok) {
    throw new Error(`Adzuna API error for ${countryCode}: ${response.status}`);
  }

  const data = await response.json();

  return (data.results || []).map((job) =>
    normalizeAdzunaJob(job, countryCode)
  );
}

// API route for the AI Job Search Assistant.
// The frontend calls this route, and this server fetches jobs from Adzuna.
app.get("/api/jobs/search", async (req, res) => {
  try {
    const {
      keyword = "",
      location = "",
      remote = "false",
      scope = "austria"
    } = req.query;

    const appId = process.env.ADZUNA_APP_ID;
    const appKey = process.env.ADZUNA_APP_KEY;

    if (!appId || !appKey) {
      return res.status(500).json({
        message: "Adzuna API credentials are missing. Please check the .env file."
      });
    }

    const keywordValue = String(keyword).trim();
    const locationValue = String(location).trim();
    const remoteOnly = String(remote) === "true";
    const searchScope = String(scope).toLowerCase().trim();

    // Austria is the default country.
    const defaultCountry = process.env.ADZUNA_DEFAULT_COUNTRY || "at";

    // Europe mode searches several country-specific Adzuna endpoints.
    // If one country fails, the others can still return results.
    const europeCountries = (process.env.ADZUNA_EU_COUNTRIES || "at,de,ch,nl,fr,gb")
      .split(",")
      .map((country) => country.trim())
      .filter(Boolean);

    const countriesToSearch =
      searchScope === "europe" ? europeCountries : [defaultCountry];

    const resultsPerCountry = searchScope === "europe" ? 8 : 20;

    const countryRequests = countriesToSearch.map((countryCode) =>
      fetchAdzunaJobsForCountry({
        countryCode,
        appId,
        appKey,
        keywordValue,
        locationValue,
        resultsPerCountry
      })
    );

    // allSettled prevents one failed country request from breaking the whole search.
    const settledResults = await Promise.allSettled(countryRequests);

    const successfulResults = [];
    const failedCountries = [];

    settledResults.forEach((result, index) => {
      const countryCode = countriesToSearch[index];

      if (result.status === "fulfilled") {
        successfulResults.push(...result.value);
      } else {
        failedCountries.push({
          country: countryCode,
          error: result.reason.message
        });

        console.warn(`Adzuna request failed for ${countryCode}:`, result.reason.message);
      }
    });

    let jobs = successfulResults;

    // If every country failed, return a real error.
    if (jobs.length === 0 && failedCountries.length === countriesToSearch.length) {
      return res.status(500).json({
        message: "All Adzuna API requests failed.",
        failedCountries
      });
    }

    // Remove duplicate jobs by URL.
    const uniqueJobs = new Map();

    jobs.forEach((job) => {
      if (job.url) {
        uniqueJobs.set(job.url, job);
      }
    });

    jobs = Array.from(uniqueJobs.values());

    // Optional remote filter.
    // Adzuna does not always provide a simple remote boolean,
    // so we check common remote-related words in the job text.
    if (remoteOnly) {
      jobs = jobs.filter((job) => {
        const text = `${job.title} ${job.location} ${job.description}`.toLowerCase();

        return (
          text.includes("remote") ||
          text.includes("home office") ||
          text.includes("homeoffice") ||
          text.includes("work from home")
        );
      });
    }

    res.json({
      jobs: jobs.slice(0, 30),
      source: "Adzuna",
      scope: searchScope,
      countries: countriesToSearch,
      failedCountries
    });
  } catch (error) {
    console.error("Adzuna job API error:", error);

    res.status(500).json({
      message: "Could not fetch jobs from Adzuna API."
    });
  }
});

// Start the Express server.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});