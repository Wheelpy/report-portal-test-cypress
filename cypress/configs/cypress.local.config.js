const { defineConfig } = require("cypress");
const path = require('path');
require("dotenv").config({ path: path.resolve(__dirname, '../../.env') });

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://reportportal.epam.com",
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    viewportWidth: 1920,
    viewportHeight: 1080,
    defaultCommandTimeout: 10000,
    execTimeout: 60000,
    taskTimeout: 60000,
    pageLoadTimeout: 60000,
    requestTimeout: 10000,
    responseTimeout: 30000,
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/screenshots",
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      reportDir: "cypress/reports",
      embeddedScreenshots: true,
      overwrite: false,
      html: true,
      json: true,
    },
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      config.env.LOGIN = process.env.LOGIN;
      config.env.PASSWORD = process.env.PASSWORD;
      return config;
    },
  },
});
