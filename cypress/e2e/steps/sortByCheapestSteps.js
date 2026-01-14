import {Then, When} from "@badeball/cypress-cucumber-preprocessor";
import productPage from "../pages/ProductPage";



When('The user clicks on the filter and selects "Price: Low to High"', () => {
    productPage.getFilter().select('lohi');
});


Then('The user sees the product list sorted by cheapest price', () => {
    productPage.verifySortedProductsByPrice();
});

afterEach(() => {
    cy.logout();
});