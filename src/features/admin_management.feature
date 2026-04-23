Feature: Admin Recipe Management
  As an admin
  I want to create and edit recipes
  So that the database stays updated

  Background:
    Given the user is logged in as an "admin"
    And the admin is on the admin dashboard

  Scenario: Navigate through admin dashboard to recipes list
    When the admin clicks on the "Recipes" card
    Then the admin should see a list of recipes

  Scenario: Navigate through admin dashboard to users list
    When the admin clicks on the "Users" card
    Then the admin should see a list of users
    