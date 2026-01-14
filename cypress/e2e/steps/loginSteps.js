import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import loginPage from "../pages/LoginPage";
import productPage from "../pages/ProductPage";



Given('The user opens the main page', () => {
    loginPage.visit();
});

Then('The user sees the {string} logo', (logoText) => {
    loginPage.verifyLogo(logoText)
})

When('The user enters username {string} and password {string}', (username, password) => {
    loginPage.enterUsername(username);
    loginPage.enterPassword(password);
});

When('The user clicks the login button', () => {
    loginPage.clickLogin();
});

Then('The user sees {string}', (message) => {
    if (message === "Correct login") {
        productPage.verifyPage();
    } else {
        loginPage.verifyErrorMessage(message);
    }
});

afterEach(() => {
    cy.logout();
});
