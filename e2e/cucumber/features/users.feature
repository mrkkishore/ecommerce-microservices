Feature: User Service API
  As an API consumer
  I want to manage users
  So that I can create, retrieve, and delete user accounts

  Background:
    Given the API gateway is running on "http://localhost:8080"

  Scenario: Get all users returns a list
    When I GET "/api/users"
    Then the response status should be 200
    And the response body should be an array

  Scenario: Create a new user successfully
    When I POST "/api/users" with body:
      | username | playwright_bdd         |
      | email    | bdd_user@test.com      |
      | password | secret123              |
    Then the response status should be 201
    And the response body should contain field "id"
    And the response body should contain field "username" with value "playwright_bdd"
    And the response body should not contain field "password"

  Scenario: Get user by ID
    Given a user exists with username "get_test_user" and email "get_test@test.com"
    When I GET "/api/users/{userId}"
    Then the response status should be 200
    And the response body should contain field "username" with value "get_test_user"

  Scenario: Create user with duplicate email returns 400
    Given a user exists with username "original_user" and email "duplicate@test.com"
    When I POST "/api/users" with body:
      | username | another_user      |
      | email    | duplicate@test.com|
      | password | pass123           |
    Then the response status should be 400

  Scenario: Create user with missing email returns 400
    When I POST "/api/users" with body:
      | username | no_email_user |
      | password | pass123       |
    Then the response status should be 400

  Scenario: Get non-existent user returns 404
    When I GET "/api/users/99999"
    Then the response status should be 404
    And the response body should contain field "message"

  Scenario: Delete a user
    Given a user exists with username "delete_me_user" and email "delete_me@test.com"
    When I DELETE "/api/users/{userId}"
    Then the response status should be 204

  Scenario: Delete non-existent user returns 404
    When I DELETE "/api/users/99999"
    Then the response status should be 404
