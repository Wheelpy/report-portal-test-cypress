class Navigation {
  elements = {
    projectSelector: {
      open: () =>
        cy.get('[class*="sidebar__main"] [class*="project-selector"]'),
      selectProject: (projectName) =>
        cy.get(
          `[class*="sidebar__main"] [class*="project-list-item"][href="#${projectName}"]`
        ),
    },
    dashboardsButton: () => cy.get('[class*="sidebar"][href*="dashboard"]'),
    launchesButton: () => cy.get('[class*="sidebar"][href*="launches"]'),
    filtersButton: () => cy.get('[class*="sidebar"][href*="filters"]'),
    debugButton: () => cy.get('[class*="sidebar"][href*="debug"]'),
    projectMembersButton: () => cy.get('[class*="sidebar"][href*="members"]'),
    settingsButton: () => cy.get('[class*="sidebar"][href*="settings"]'),
    userBlock: {
      open: () => cy.get('[class*="user-block"]'),
      profile: () => cy.get('[class*="menu-item"][href="#userProfile"]'),
      api: () => cy.get('[class*="menu-item"][href="#api"]'),
      logout: () => cy.get('[class*="menu-item"]:contains("Logout")'),
    },
  };

  methods = {
    selectProject: (projectName) => {
      this.elements.projectSelector.open().click();
      this.elements.projectSelector.selectProject(projectName).click();
    },
    goToLaunches: () => {
      this.elements.launchesButton().click();
    },
    goToProfile: () => {
      this.elements.userBlock.open().click();
      this.elements.userBlock.profile().click();
    },
    goToAPI: () => {
      this.elements.userBlock.open().click();
      this.elements.userBlock.api().click();
    },
    logout: () => {
      this.elements.userBlock.open().click();
      this.elements.userBlock.logout().click();
    },
  };
}

module.exports = new Navigation();
