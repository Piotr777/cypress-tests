Feature: Test

Background:
  Given The user is logged into the website

Scenario: Removing a product from the cart
  When The user selects "Sauce Labs Backpack" product and adds it to the cart
  When The user goes to cart
  When The user removes "Sauce Labs Backpack" from the cart
  Then The cart should be empty