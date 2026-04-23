Feature: Admin User Management
    Background:
        Given the user is logged in as an "admin"
        And the following users exist in the system:
        | username | email          | role  |
        | Alice    | alice@test.com | admin |
        | Bob      | bob@test.com   | user  |

  Scenario: Search for a specific user
    Given the admin is on the admin users page
    When the admin searches for "Bob"
    Then only the user "Bob" should be visible in the table
    And the user "Alice" should not be visible

  Scenario: Navigate to user edit page
    Given the admin is on the admin users page
    When the admin clicks the "Edit" button for user "Alice"
    Then the admin should be redirected to the edit page for that user