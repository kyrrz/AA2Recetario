Feature: Admin Recipe Management

  Background:
    Given the user is logged in as an "admin"

  Scenario: Filter recipes by title
    Given the following recipes exist in the admin panel:
      | title           | servings | rating |
      | Paella Val      | 4        | 5      |
      | Tortilla Potato | 2        | 4      |
    And the admin is on the admin recipes page
    When the admin types "Paella" into the search box
    Then the table should show "Paella Val"
    And the table should not show "Tortilla Potato"

  Scenario: Delete a recipe
    Given the following recipes exist in the admin panel:
      | title      | servings | rating |
      | Bad Recipe | 1        | 1      |
    And the admin is on the admin recipes page
    When the admin clicks the "Delete" button for the recipe "Bad Recipe"
    Then the recipe "Bad Recipe" should disappear from the list

  Scenario: Sort recipes by rating
    Given the following recipes exist in the admin panel:
      | title       | rating |
      | Low Rating  | 1      |
      | High Rating | 5      |
    And the admin is on the admin recipes page
    When the admin clicks on the "Rating" header to sort
    Then the "High Rating" recipe should appear before "Low Rating"