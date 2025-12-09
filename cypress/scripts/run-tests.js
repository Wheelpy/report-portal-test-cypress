const cypress = require("cypress");
const fs = require("fs");
const path = require("path");

const CONFIGS = {
  local: {
    name: "Local Chrome",
    configFile: "cypress/configs/cypress.local.config.js",
    env: { ENVIRONMENT: "local" },
  },
  grid: {
    name: "Grid (common)",
    configFile: "cypress/configs/cypress.grid.config.js",
    env: { ENVIRONMENT: "grid" },
  },
  "grid:chrome": {
    name: "Grid Chrome",
    configFile: "cypress/configs/browsers/chrome.grid.config.js",
    env: { BROWSER_NAME: "chrome" },
  },
  "grid:firefox": {
    name: "Grid Firefox",
    configFile: "cypress/configs/browsers/firefox.grid.config.js",
    env: { BROWSER_NAME: "firefox" },
  },
  "grid:edge": {
    name: "Grid Edge",
    configFile: "cypress/configs/browsers/edge.grid.config.js",
    env: { BROWSER_NAME: "MicrosoftEdge" },
  },
};

async function runTests(configKey, spec = null) {
  const config = CONFIGS[configKey];
  if (!config) {
    console.error(`❌ Configuration "${configKey}" not found`);
    process.exit(1);
  }

  console.log(`\n🚀 Starting: ${config.name}`);
  console.log(`📁 Config: ${config.configFile}`);

  const options = {
    configFile: config.configFile,
    env: { ...process.env, ...config.env },
  };

  if (spec) {
    options.spec = spec;
    console.log(`🎯 Test: ${spec}`);
  }

  try {
    const result = await cypress.run(options);

    const report = {
      config: configKey,
      name: config.name,
      timestamp: new Date().toISOString(),
      status: result.status,
      tests: result.runs?.[0]?.stats?.tests || 0,
      passes: result.runs?.[0]?.stats?.passes || 0,
      failures: result.runs?.[0]?.stats?.failures || 0,
    };

    console.log(`\n📊 Result: ${report.status}`);
    console.log(`   Tests: ${report.tests}`);
    console.log(`   Passes: ${report.passes}`);
    console.log(`   Failures: ${report.failures}`);

    return report;
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    return {
      config: configKey,
      name: config.name,
      status: "error",
      error: error.message,
    };
  }
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0] || "help";

  switch (command) {
    case "local":
      await runTests("local", args[1]);
      break;

    case "grid":
      if (args[1]) {
        await runTests(`grid:${args[1]}`, args[2]);
      } else {
        console.log("🔄 Parallel launch of all browsers in Grid...");
        const results = await Promise.all([
          runTests("grid:chrome"),
          runTests("grid:firefox"),
          runTests("grid:edge"),
        ]);

        console.log("\n📋 Report:");
        results.forEach((r) => {
          console.log(
            `  ${r.status === "finished" ? "✅" : "❌"} ${r.name}: ${
              r.passes
            }/${r.tests}`
          );
        });
      }
      break;

    case "help":
    default:
      console.log(`
📚 Available commands:

npm run test:local [spec]    - Local launch
npm run test:grid            - All browsers in Grid
npm run test:grid:chrome     - Only Chrome Grid
npm run test:grid:firefox    - Only Firefox в Grid
npm run test:grid:edge       - Only Edge в Grid

Or via script:
node cypress/scripts/run-tests.js local
node cypress/scripts/run-tests.js grid chrome
      `);
      break;
  }
}

main();
