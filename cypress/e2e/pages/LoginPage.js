class LoginPage{
    visit() {
        cy.visit("/")
    }
    verifyLogo(logoText) {
        cy.get('.login_logo').should('have.text', logoText);
    }
    enterUsername(username) {
        cy.get('#user-name').type(username);
    }
    enterPassword(password) {
        cy.get('#password').type(password);
    }
    clickLogin() {
        cy.get('#login-button').should('be.visible').click();
    }

    verifyErrorMessage(errorMessage) {
        cy.get('[data-test="error"]').should('have.text', errorMessage)
    }

    logout() {
        cy.get('[id="react-burger-menu-btn"]').click();
        cy.get('[data-test="logout-sidebar-link"]').click();
    }

}
export default new LoginPage();