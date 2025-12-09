class LoginPage {
  elements = {
    loginInput: () => cy.get('input[name="login"]'),
    passwordInput: () => cy.get('input[name="password"]'),
    loginButton: () => cy.get('button[type="submit"]'),
  };

  methods = {
    fillLogin: (login) => elements.loginInput().type(login),
    fillPassword: (password) => elements.passwordInput().type(password),
    clickLogin: () => elements.loginButton().click(),
    loginMethod: (login, password) => {
      this.elements.loginInput().type(login);
      this.elements.passwordInput().type(password);
      this.elements.loginButton().click();
    },
  };
}

module.exports = new LoginPage();
