Feature: Adding a product to the chart
  As a user of the SauceDemo website
  I want to add a product to the chart
  So that I can proceed to the checkout process

Background:
  Given The user is logged into the website

Scenario Outline: Adding a product to the cart
  When The user select the product "<product>" and add it to the cart
  And The user go to the cart
  Then The user should see "<product>" in the cart

  Examples:
    | product                 |
    | Sauce Labs Backpack     |
    | Sauce Labs Bike Light   |
    | Sauce Labs Bolt T-Shirt |
