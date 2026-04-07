Feature: Payment Service API
  As an API consumer
  I want to manage payments
  So that I can create and process payments for orders

  Background:
    Given the API gateway is running on "http://localhost:8080"

  Scenario: Get all payments returns a list
    When I GET "/api/payments"
    Then the response status should be 200
    And the response body should be an array

  Scenario: Create a PENDING payment successfully
    When I POST "/api/payments" with body:
      | orderId       | 1      |
      | userId        | 1      |
      | amount        | 99.99  |
      | paymentMethod | paypal |
    Then the response status should be 201
    And the response body should contain field "id"
    And the response body should contain field "status" with value "PENDING"
    And the response body should contain field "currency" with value "USD"

  Scenario: Get payment by ID
    Given a payment exists for orderId 1 userId 1 amount 49.99 method "paypal"
    When I GET "/api/payments/{paymentId}"
    Then the response status should be 200
    And the response body should contain field "id"

  Scenario: Process a payment marks it COMPLETED
    Given a payment exists for orderId 1 userId 1 amount 75.00 method "credit_card"
    When I POST "/api/payments/{paymentId}/process"
    Then the response status should be 200
    And the response body should contain field "status" with value "COMPLETED"
    And the response body should contain field "paidAt"

  Scenario: Processing an already-completed payment returns 409
    Given a payment exists for orderId 1 userId 1 amount 75.00 method "credit_card"
    And the payment has been processed
    When I POST "/api/payments/{paymentId}/process"
    Then the response status should be 409

  Scenario: Fail a payment marks it FAILED
    Given a payment exists for orderId 1 userId 1 amount 20.00 method "debit_card"
    When I POST "/api/payments/{paymentId}/fail"
    Then the response status should be 200
    And the response body should contain field "status" with value "FAILED"

  Scenario: Create payment with missing userId returns 400
    When I POST "/api/payments" with body:
      | orderId       | 1      |
      | amount        | 50.00  |
      | paymentMethod | paypal |
    Then the response status should be 400

  Scenario: Get non-existent payment returns 404
    When I GET "/api/payments/99999"
    Then the response status should be 404

  Scenario: Delete a payment
    Given a payment exists for orderId 1 userId 1 amount 10.00 method "paypal"
    When I DELETE "/api/payments/{paymentId}"
    Then the response status should be 204
