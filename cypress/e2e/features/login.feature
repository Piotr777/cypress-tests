Feature: Login on website
  As a user of Sauce Demo
  I want login on website

  Scenario Outline: Login with various credentials
    Given The user opens the main page
    Then The user sees the "Swag Labs" logo
    When The user enters username "<username>" and password "<password>"
    When The user clicks the login button
    Then The user sees "<message>"

    Examples:
      | username               |password           |message                                                                    |
      | standard_user          |secret_sauce       |Correct login                                                                           |
      | standard_user          |wrong_pass         |Epic sadface: Username and password do not match any user in this service  |
      | wrong_user             |secret_sauce       |Epic sadface: Username and password do not match any user in this service  |
