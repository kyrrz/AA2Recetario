Feature: User Authentication and Profile
  As a user
  I want to be able to register, login and see my profile
  So that I can access personalized features

  Background:
    Given the API is ready to handle requests

  Scenario: Successful registration and login
    When the user registers with email "nuevo@test.com", username "chef123" and password "pass123"
    And the user logs in with email "nuevo@test.com" and password "pass123"
    Then the user should see their profile page
    And the username "chef123" should be displayed

  Scenario: User becomes admin from profile
    Given the user is logged in as a "user"
    And the user is on the profile page
    When the user enters the admin secret "111"
    And clicks the "Upgrade to Admin" button
    Then an alert should say "You are now admin!"
    And the profile should reflect the new role