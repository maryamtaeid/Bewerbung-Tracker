// validators.js
// Simple form validation for the Bewerbung Tracker

export function validateApp(app) {
  const errors = {};

  // 1) Required fields
  if (!app.company || app.company.trim() === "") {
    errors.company = "Company is required.";
  }

  if (!app.position || app.position.trim() === "") {
    errors.position = "Position is required.";
  }

  // 2) Optional URL validation
  // only validate if user typed something
  if (app.jobLink && app.jobLink.trim() !== "") {
    try {
      new URL(app.jobLink);
    } catch {
      errors.jobLink = "Job link must be a valid URL (https://...).";
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
