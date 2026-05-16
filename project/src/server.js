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
// This is useful for API routes.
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
    // Europe mode searches several country-specific Adzuna endpoints and merges the results.
    const defaultCountry = process.env.ADZUNA_DEFAULT_COUNTRY || "at";
    const europeCountries = (process.env.ADZUNA_EU_COUNTRIES || "at,de,ch,nl,fr,gb")
      .split(",")
      .map((country) => country.trim())
      .filter(Boolean);

    const countriesToSearch =
      searchScope === "europe" ? europeCountries : [defaultCountry];

    const page = 1;
    const resultsPerCountry = 10;

    const requests = countriesToSearch.map(async (countryCode) => {
      const apiUrl = new URL(
        `https://api.adzuna.com/v1/api/jobs/${countryCode}/search/${page}`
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

      // Adzuna does not provide a universal remote filter in the same simple way.
      // Therefore remote filtering is handled after receiving the results.
      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error(`Adzuna API error for ${countryCode}: ${response.status}`);
      }

      const data = await response.json();

      return (data.results || []).map((job) =>
        normalizeAdzunaJob(job, countryCode)
      );
    });

    const resultsByCountry = await Promise.all(requests);

    let jobs = resultsByCountry.flat();

    // Remove duplicate jobs by URL.
    const uniqueJobs = new Map();

    jobs.forEach((job) => {
      if (job.url) {
        uniqueJobs.set(job.url, job);
      }
    });

    jobs = Array.from(uniqueJobs.values());

    // Optional remote filter.
    // Since external APIs may describe remote work inside the text, we check title,
    // location, and description for common remote-related words.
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
      countries: countriesToSearch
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