Feature: Buying a product
  As a user of Sauce Demo
  I want buy a product


Background:
  Given The user is logged into the website


Scenario Outline: Buying a product
  When The user selects "<product>" and adds it to the cart
  When The user goes to the cart
  When The user clicks Checkout button
  When The user enters "<firstName>", "<lastName>" and "<zipCode>"
  And The user clicks Continue button
  Then The user sees the Checkout Overview page
  When The user clicks Finish button
  Then The user sees the confirmation message: "Thank you for your order!"

  Examples:
    | product                                           | firstName | lastName | zipCode |
    | Sauce Labs Backpack                               | Piotr     | Test     | 40-748  |
    | Sauce Labs Backpack, Sauce Labs Bike Light        | Anna      | Kowalska | AA-AAA  |
    | Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket | John      | Doe      | 99-999  |