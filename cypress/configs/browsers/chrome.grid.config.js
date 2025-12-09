const gridBaseConfig = require("../cypress.grid.config.js");

module.exports = {
  ...gridBaseConfig,
  e2e: {
    ...gridBaseConfig.e2e,
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);

      config.browser = "chrome";
      config.browserVersion = process.env.BROWSER_VERSION || "latest";
      config.platform = process.env.PLATFORM || "macOS Ventura";
      config.projectId = "reportportal-chrome-tests";

      if (config.reporterOptions) {
        config.reporterOptions.reportDir = "cypress/reports/grid/chrome";
      }

      return config;
    },
  },
  env: {
    ...gridBaseConfig.env,
    BROWSER_NAME: "chrome",
    BROWSER_VERSION: process.env.BROWSER_VERSION || "latest",
  },
};
