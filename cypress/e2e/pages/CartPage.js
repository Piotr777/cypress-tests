class CartPage{
    verifyCart(product) {
        cy.get('[data-test="inventory-item-name"]').should('have.text', product);
    }


    clickCheckoutBtn() {
        cy.get('[data-test="checkout"]').click();
    }


    clickRemoveBtn() {
        cy.get('[data-test="remove-sauce-labs-backpack"]').click();
    }

    verifyEmptyCart() {
        cy.get('[data-test="inventory-item"]').should('not.exist');
    }

}

export default new(CartPage)