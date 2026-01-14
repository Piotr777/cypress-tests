Feature: Sorting products by cheapest price
  As a user of Sauce Demo
  I want to sort the product list by cheapest price

Background:
  Given The user is logged into the website

  Scenario: Sorting products from low to high
    When The user clicks on the filter and selects "Price: Low to High"
    Then The user sees the product list sorted by cheapest price