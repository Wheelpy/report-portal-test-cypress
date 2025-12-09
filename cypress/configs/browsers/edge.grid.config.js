const gridBaseConfig = require("../cypress.grid.config.js");

module.exports = {
  ...gridBaseConfig,
  e2e: {
    ...gridBaseConfig.e2e,
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);

      config.browser = "MicrosoftEdge";
      config.browserVersion = process.env.BROWSER_VERSION || "latest";
      config.platform = process.env.PLATFORM || "Windows 10";
      config.projectId = "reportportal-edge-tests";

      if (config.reporterOptions) {
        config.reporterOptions.reportDir = "cypress/reports/grid/edge";
      }

      return config;
    },
  },
  env: {
    ...gridBaseConfig.env,
    BROWSER_NAME: "MicrosoftEdge",
  },
};
