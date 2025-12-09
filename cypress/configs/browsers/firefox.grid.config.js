const gridBaseConfig = require("../cypress.grid.config.js");

module.exports = {
  ...gridBaseConfig,
  e2e: {
    ...gridBaseConfig.e2e,
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);

      config.browser = "firefox";
      config.browserVersion = process.env.BROWSER_VERSION || "latest";
      config.platform = process.env.PLATFORM || "macOS Ventura";
      config.projectId = "reportportal-firefox-tests";

      config.defaultCommandTimeout = 25000;
      config.pageLoadTimeout = 150000;

      if (config.reporterOptions) {
        config.reporterOptions.reportDir = "cypress/reports/grid/firefox";
      }

      return config;
    },
  },
  env: {
    ...gridBaseConfig.env,
    BROWSER_NAME: "firefox",
  },
};
