Feature: Order Service API
  As an API consumer
  I want to manage orders
  So that I can place, track, and cancel orders

  Background:
    Given the API gateway is running on "http://localhost:8080"
    And a user exists with username "order_bdd_user" and email "order_bdd@test.com"
    And a product exists with name "Order BDD Product" and price 50.00

  Scenario: Get all orders returns a list
    When I GET "/api/orders"
    Then the response status should be 200
    And the response body should be an array

  Scenario: Place a new order successfully
    When I POST "/api/orders" with userId and productId and quantity 2
    Then the response status should be 201
    And the response body should contain field "id"
    And the response body should contain field "status" with value "PENDING"
    And the response body should contain field "userId"

  Scenario: Get order by ID
    Given an order exists for the current user and product with quantity 1
    When I GET "/api/orders/{orderId}"
    Then the response status should be 200
    And the response body should contain field "id"

  Scenario: Update order status to CONFIRMED
    Given an order exists for the current user and product with quantity 1
    When I PATCH "/api/orders/{orderId}/status" with status "CONFIRMED"
    Then the response status should be 200
    And the response body should contain field "status" with value "CONFIRMED"

  Scenario: Order with excessive quantity returns 400
    When I POST "/api/orders" with userId and productId and quantity 999999
    Then the response status should be 400
    And the response body should contain field "message"

  Scenario: Get non-existent order returns 404
    When I GET "/api/orders/99999"
    Then the response status should be 404

  Scenario: Delete an order
    Given an order exists for the current user and product with quantity 1
    When I DELETE "/api/orders/{orderId}"
    Then the response status should be 204
