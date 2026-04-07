Feature: Notification Service API
  As an API consumer
  I want to manage notifications
  So that I can send and track user notifications

  Background:
    Given the API gateway is running on "http://localhost:8080"

  Scenario: Get all notifications returns a list
    When I GET "/api/notifications"
    Then the response status should be 200
    And the response body should be an array

  Scenario: Send an EMAIL notification
    When I POST "/api/notifications" with body:
      | userId  | 1                        |
      | message | Hello from Cucumber BDD  |
      | type    | EMAIL                    |
      | subject | BDD Test Subject         |
    Then the response status should be 201
    And the response body should contain field "id"
    And the response body should contain field "type" with value "EMAIL"
    And the response body should contain field "status" with value "SENT"

  Scenario: Send an SMS notification
    When I POST "/api/notifications" with body:
      | userId  | 1                  |
      | message | SMS from Cucumber  |
      | type    | SMS                |
    Then the response status should be 201
    And the response body should contain field "type" with value "SMS"

  Scenario: Send a PUSH notification
    When I POST "/api/notifications" with body:
      | userId  | 1                   |
      | message | Push from Cucumber  |
      | type    | PUSH                |
    Then the response status should be 201
    And the response body should contain field "type" with value "PUSH"

  Scenario: Send an IN_APP notification
    When I POST "/api/notifications" with body:
      | userId  | 1                     |
      | message | In-app from Cucumber  |
      | type    | IN_APP                |
    Then the response status should be 201
    And the response body should contain field "type" with value "IN_APP"

  Scenario: Get notification by ID
    Given a notification exists for userId 1 with message "Findable notification" and type "EMAIL"
    When I GET "/api/notifications/{notificationId}"
    Then the response status should be 200
    And the response body should contain field "id"

  Scenario: Send notification with invalid type returns 400
    When I POST "/api/notifications" with body:
      | userId  | 1              |
      | message | bad type test  |
      | type    | FAX            |
    Then the response status should be 400

  Scenario: Send notification with missing message returns 400
    When I POST "/api/notifications" with body:
      | userId | 1     |
      | type   | EMAIL |
    Then the response status should be 400

  Scenario: Get non-existent notification returns 404
    When I GET "/api/notifications/99999"
    Then the response status should be 404

  Scenario: Delete a notification
    Given a notification exists for userId 1 with message "Delete me notification" and type "SMS"
    When I DELETE "/api/notifications/{notificationId}"
    Then the response status should be 204
