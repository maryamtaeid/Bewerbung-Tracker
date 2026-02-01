/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  testDir: "./project/tests",
  testMatch: ["**/*.spec.js"],
  use: {
    baseURL: "http://localhost:3000",
    headless: true
  },
  reporter: [["html", { open: "never" }]],   
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120000
  }
};

export default config;
