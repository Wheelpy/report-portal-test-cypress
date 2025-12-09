const { expect } = require("chai");
const launches = require("../../pages/launches");
const navigation = require("../../pages/navigation");

describe("Launches", () => {
  beforeEach(() => {
    cy.loginReportPortal(Cypress.env("LOGIN"), Cypress.env("PASSWORD"));
    cy.visit("/ui/#aleksandr_pochechura_personal/");
    navigation.methods.goToLaunches();
  });

  it("user is able to see launches list sorted by most recent by default", () => {
    launches.elements.headers.startTime.titleActive().should("exist");
  });

  it("user is able to change sorting of launches list to 'TOTAL ascending'", () => {
    launches.methods.sortByTotalAsc();
  });

  it("each launch contains tests count data", () => {
    launches.elements.rows.rowWrapper().each((row) => {
      row.find(launches.elements.rows.rowData.testsCount.total());
      row.find(launches.elements.rows.rowData.testsCount.passed());
      row.find(launches.elements.rows.rowData.testsCount.failed());
      row.find(launches.elements.rows.rowData.testsCount.skipped());
      row.find(launches.elements.rows.rowData.testsCount.productBug());
      row.find(launches.elements.rows.rowData.testsCount.automationBug());
      row.find(launches.elements.rows.rowData.testsCount.systemIssue());
      row.find(launches.elements.rows.rowData.testsCount.toInvestigate());
    });
  });

  it("user is able to select several launches and compare them", () => {
    launches.methods.selectLaunch(0);
    launches.methods.selectLaunch(1);

    launches.methods.actions.compare();
    launches.elements.compareLaunchesWindow.title().should("exist");
  });

  it("user is able to remove launch", () => {
    let firstLaunchName;

    launches.elements.rows
      .launchName()
      .eq(0)
      .invoke("text")
      .then(($launchName) => {
        firstLaunchName = $launchName.trim();
      });

    launches.methods.selectLaunch(0);
    launches.methods.actions.remove();
    launches.methods.confirmRemoval();
    launches.elements.notifications
      .successfullLaunchDelete()
      .should("be.visible");

    cy.reload();

    launches.elements.rows
      .launchName()
      .eq(0)
      .invoke("text")
      .then(($launchName) => {
        const newLaunchName = $launchName.trim();
        expect(newLaunchName).not.to.be.empty;
        expect(newLaunchName).not.to.equal(firstLaunchName);
      });
  });

  it("check user is able to move to appropriate launch view clicking on Launch name", () => {
    launches.elements.rows.launchName().eq(0).click();
    cy.url().should("include", "/launches/all/");
  });
});
