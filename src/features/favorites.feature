Feature: Favorites page

  Scenario: User has no favorites
    Given the user is logged in
    And the user has no favorite recipes
    When the favorites page is loaded
    Then "No favorites yet" is visible

  Scenario: User has favorites and recipes load correctly
    Given the user is logged in
    And the user has favorite recipes with ids:
      | 1 |
      | 2 |
    And the API returns recipe details successfully
    When the favorites page is loaded
    Then the recipes are displayed

  Scenario: Error loading favorite recipes
    Given the user is logged in
    And the user has favorite recipes with ids:
      | 1 |
    And the API fails
    When the favorites page is loaded
    Then the error message "Error loading favorite recipes" is shown