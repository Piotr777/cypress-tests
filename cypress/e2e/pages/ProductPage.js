class ProductPage {

    getProduct(product) {
        return cy.get('[data-test="inventory-item-name"]').should('exist')
            .filter((index, el) => Cypress.$(el).text().trim() === product)
            .parent()
            .parent();
    }

    addProductToCart(product) {
        this.getProduct(product).siblings('.pricebar')
            .find('[data-test^="add-to-cart"]').click();
    }

    goToCart() {
        cy.get('[data-test="shopping-cart-link"]').click()
    }

    getFilter() {
        return cy.get('[data-test="product-sort-container"]')
    }

    getProductList() {
        return cy.get('[data-test="inventory-list"]')
    }

    verifySortedProductsByPrice() {
        cy.get('.inventory_item_price') // Pobierz wszystkie ceny
            .then($prices => {
                const priceValues = $prices.toArray().map(el => parseFloat(el.innerText.replace('$', '')));
                const sortedPrices = [...priceValues].sort((a, b) => a - b);
                expect(priceValues).to.deep.equal(sortedPrices);
            });
    }

    verifyPage() {
        cy.location('protocol').should('eq', 'https:');
        cy.get('[data-test="title"]').should('have.text', 'Products');
    }

}

export default new ProductPage();