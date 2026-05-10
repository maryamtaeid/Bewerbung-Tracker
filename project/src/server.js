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
// This is useful for future API routes.
app.use(express.json());

// Serve static frontend files from the public folder.
app.use(express.static(path.join(__dirname, "..", "public")));

// Redirect the root URL to the main HTML page.
app.get("/", (req, res) => {
  res.redirect("/index.html");
});

// API route for the AI Job Search Assistant.
// The frontend calls this route, and this server fetches jobs from an external job API.
app.get("/api/jobs/search", async (req, res) => {
  try {
    const {
      keyword = "",
      location = "",
      remote = "false",
      visa = "false"
    } = req.query;

    // Convert query values to lowercase strings for easier comparison.
    const keywordLower = String(keyword).toLowerCase().trim();
    const locationLower = String(location).toLowerCase().trim();
    const remoteOnly = String(remote) === "true";
    const visaRequired = String(visa) === "true";

    // External job API.
    // This API does not require an API key, so it is suitable for a student project.
    const apiUrl = new URL("https://www.arbeitnow.com/api/job-board-api");

    // Optional filter for jobs with visa sponsorship.
    if (visaRequired) {
      apiUrl.searchParams.set("visa_sponsorship", "true");
    }

    // Fetch jobs from the external API.
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`External API error: ${response.status}`);
    }

    const data = await response.json();

    // The Arbeitnow API returns the job list inside data.data.
    let jobs = data.data || [];

    // Filter jobs on our own server based on keyword, location, and remote option.
    jobs = jobs.filter((job) => {
      const title = (job.title || "").toLowerCase();
      const company = (job.company_name || "").toLowerCase();
      const jobLocation = (job.location || "").toLowerCase();
      const description = (job.description || "").toLowerCase();

      // Match keyword against title, company name, and job description.
      const keywordMatch =
        !keywordLower ||
        title.includes(keywordLower) ||
        company.includes(keywordLower) ||
        description.includes(keywordLower);

      // Match location against the job location.
      const locationMatch =
        !locationLower || jobLocation.includes(locationLower);

      // If remoteOnly is true, only remote jobs are accepted.
      const remoteMatch =
        !remoteOnly || job.remote === true || job.remote === "true";

      return keywordMatch && locationMatch && remoteMatch;
    });

    // Return only the first 20 matching jobs to keep the frontend clean.
    res.json({
      jobs: jobs.slice(0, 20)
    });
  } catch (error) {
    console.error("Job API error:", error);

    res.status(500).json({
      message: "Could not fetch jobs from the external API."
    });
  }
});

// Start the Express server.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});