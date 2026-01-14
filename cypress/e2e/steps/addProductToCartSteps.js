import {Given, Then, When} from "@badeball/cypress-cucumber-preprocessor";
import loginPage from "../pages/LoginPage";
import productPage from "../pages/ProductPage";
import cartPage from "../pages/CartPage"

When('The user select the product {string} and add it to the cart', (product) => {
    productPage.addProductToCart(product);
})


When('The user go to the cart', () => {
    productPage.goToCart();
});


Then('The user should see {string} in the cart', (product) => {
    cartPage.verifyCart(product);
});


afterEach(() => {
    cy.logout();
});
