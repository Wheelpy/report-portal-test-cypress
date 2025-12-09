const { defineConfig } = require("cypress");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });

const gridBaseConfig = {
  e2e: {
    baseUrl: "https://reportportal.epam.com",
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    viewportWidth: 1920,
    viewportHeight: 1080,
    defaultCommandTimeout: 20000,
    execTimeout: 120000,
    taskTimeout: 120000,
    pageLoadTimeout: 120000,
    requestTimeout: 20000,
    responseTimeout: 60000,
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/screenshots/grid",
    video: false,
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "cypress/reports/grid",
      embeddedScreenshots: true,
      overwrite: true,
      html: true,
      json: true,
    },
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    },
  },
  env: {
    LOGIN: process.env.LOGIN,
    PASSWORD: process.env.PASSWORD,
    ENVIRONMENT: "grid",
    SELENIUM_HUB: process.env.SELENIUM_HUB || "http://localhost:4444",
  },
  experimentalWebKitSupport: true,
};

module.exports = defineConfig(gridBaseConfig);
