import {Given, Then, When} from "@badeball/cypress-cucumber-preprocessor";
import loginPage from "../pages/LoginPage";
import productPage from "../pages/ProductPage";
import cartPage from "../pages/CartPage";





When('The user selects "Sauce Labs Backpack" product and adds it to the cart', () => {
    productPage.addProductToCart('Sauce Labs Backpack');
});


When('The user goes to cart', () => {
    productPage.goToCart();
});


When('The user removes "Sauce Labs Backpack" from the cart', () => {
    cartPage.clickRemoveBtn();
});


Then('The cart should be empty', () => {
    cartPage.verifyEmptyCart();
});