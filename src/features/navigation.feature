Feature: User Navigation Experience
  Scenario: Search for a recipe in Home
    Given the user is on the home page
    When the user searches for "Pizza"
    Then the recipes should be filtered by "Pizza"

  Scenario: Accessing a non-existent page
    When the user navigates to "/this-page-does-not-exist"
    Then the 404 error page should be displayed
    And a "Return to Home" link should be available