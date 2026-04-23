Feature: Admin User Edit

  Background:
    Given the user is logged in as an "admin"

  Scenario: Update user information successfully
    Given the admin wants to edit a user with id "5" and name "John Doe"
    And the admin is on the edit page for user "5"
    When the admin changes the username to "John Updated"
    And the admin changes the role to "admin"
    And the admin clicks the "Update User" button
    Then the admin should see a success message or be redirected to the users list