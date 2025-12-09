class LaunchesPage {
  elements = {
    actions: {
      open: () => cy.contains('[class*="ghostMenuButton"]', "Actions"),
      selectCompare: () => cy.contains('[class*="ghostMenuButton"]', "Compare"),
      selectDelete: () => cy.contains('[class*="ghostMenuButton"]', "Delete"),
    },
    headers: {
      startTime: {
        titleActive: () =>
          cy.get('[class*="sorting-active"]').contains("start time"),
      },
      total: {
        title: () => cy.get('[class*="sorting"]').contains("total"),
        titleActive: () =>
          cy.get('[class*="sorting-active"]').contains("total"),
      },
    },
    rows: {
      rowWrapper: () => cy.get('[class*="grid-row-wrapper"]'),
      launchName: () =>
        cy.get(
          '[data-id] [class*="itemInfo__edit-number-box"] a[class*="itemInfo__name-link"] span'
        ),
      rowData: {
        testsCount: {
          total: () =>
            cy.get('[class*="executionStatistics__title"]').contains("total"),
          passed: () =>
            cy.get('[class*="executionStatistics__title"]').contains("passed"),
          failed: () =>
            cy.get('[class*="executionStatistics__title"]').contains("failed"),
          skipped: () =>
            cy.get('[class*="executionStatistics__title"]').contains("skipped"),
          productBug: () =>
            cy.get('[class*="defectStatistics__type-product_bug"]'),
          automationBug: () =>
            cy.get('[class*="defectStatistics__type-automation_bug"]'),
          systemIssue: () =>
            cy.get('[class*="defectStatistics__type-system_issue"]'),
          toInvestigate: () =>
            cy.get('[class*="defectStatistics__type-to_investigate"]'),
        },
      },
      selectButton: () =>
        cy.get('[class*="grid-row-wrapper"] [class*="checkIcon__square"]'),
    },
    compareLaunchesWindow: {
      title: () =>
        cy
          .get('[class*="modalHeader__modal-title"]')
          .contains("Compare launches"),
    },
    confirmationModal: {
      deleteConfirmButton: () =>
        cy.get('button[class*="color-tomato"]').contains("Delete"),
    },
    notifications: {
      successfullLaunchDelete: () =>
        cy
          .get('[data-automation-id="notificationItem"]')
          .contains("Launch was deleted"),
    },
  };

  methods = {
    sortByTotalAsc: () => {
      this.elements.headers.total.title().click();
      this.elements.headers.total.titleActive().should("exist");
    },
    selectLaunch: (launchNumber) => {
      this.elements.rows.selectButton().eq(launchNumber).click();
    },
    actions: {
      compare: () => {
        this.elements.actions.open().click();
        this.elements.actions.selectCompare().click();
      },
      remove: () => {
        this.elements.actions.open().click();
        this.elements.actions.selectDelete().click();
      },
    },
    confirmRemoval: () => {
      this.elements.confirmationModal.deleteConfirmButton().click();
    },
  };
}

module.exports = new LaunchesPage();
