import {Given, Then, When} from "@badeball/cypress-cucumber-preprocessor";
import loginPage from "../pages/LoginPage";
import productPage from "../pages/ProductPage";
import cartPage from "../pages/CartPage";
import checkoutPage from "../pages/CheckoutPage";

Given('The user is logged into the website', () => {
    loginPage.visit()
    cy.login();
});



When('The user selects {string} and adds it to the cart', (productList) => {
    productList.split(',').map(product => product.trim()).forEach(product => {
        // productPage.getProduct(product);
        productPage.addProductToCart(product);
    });
});



When('The user goes to the cart', () => {
    productPage.goToCart();
});


When('The user clicks Checkout button', () => {
    cartPage.clickCheckoutBtn();
});


When('The user enters {string}, {string} and {string}', (firstName, lastName, zipCode) => {
    checkoutPage.enterFirstName(firstName);
    checkoutPage.enterLastName(lastName);
    checkoutPage.enterZipCode(zipCode);
});


When('The user clicks Continue button', () => {
    checkoutPage.clickContinueBtn();
});


Then('The user sees the Checkout Overview page', () => {
    checkoutPage.verifyCheckoutOverview()
});


When('The user clicks Finish button', () => {
    checkoutPage.clickFinishBtn()
});


Then('The user sees the confirmation message: "Thank you for your order!"', () => {
    checkoutPage.verifyCheckoutComplete()
});


afterEach(() => {
    cy.logout();
});
