class CheckoutPage {
    enterFirstName(firstName) {
        cy.get('[data-test="firstName"]').type(firstName);
    }


    enterLastName(lastName) {
        cy.get('[data-test="lastName"]').type(lastName);
    }


    enterZipCode(zipCode) {
        cy.get('[data-test="postalCode"]').type(zipCode);
    }


    clickContinueBtn() {
        cy.get('[data-test="continue"]').click();
    }


    clickFinishBtn() {
        cy.get('[data-test="finish"]').click();
    }

    verifyCheckoutOverview() {
        cy.url().should('include', 'checkout-step-two.html');
        cy.get('.title').should('have.text', 'Checkout: Overview');
    }


    verifyCheckoutComplete() {
        cy.url().should('eq', 'https://www.saucedemo.com/checkout-complete.html')
        cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
    }
}

export default new(CheckoutPage)