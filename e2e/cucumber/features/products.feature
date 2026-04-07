Feature: Product Service API
  As an API consumer
  I want to manage products
  So that I can create, retrieve, and delete products in the catalogue

  Background:
    Given the API gateway is running on "http://localhost:8080"

  Scenario: Get all products returns a list
    When I GET "/api/products"
    Then the response status should be 200
    And the response body should be an array

  Scenario: Create a new product successfully
    When I POST "/api/products" with body:
      | name  | BDD Test Product |
      | price | 29.99            |
      | stock | 100              |
    Then the response status should be 201
    And the response body should contain field "id"
    And the response body should contain field "name" with value "BDD Test Product"
    And the response body should contain field "price"

  Scenario: Get product by ID
    Given a product exists with name "Findable Product" and price 15.00
    When I GET "/api/products/{productId}"
    Then the response status should be 200
    And the response body should contain field "name" with value "Findable Product"

  Scenario: Create product with missing name returns 400
    When I POST "/api/products" with body:
      | price | 9.99 |
      | stock | 10   |
    Then the response status should be 400

  Scenario: Create product with negative price returns 400
    When I POST "/api/products" with body:
      | name  | Bad Price Product |
      | price | -5.00             |
      | stock | 10                |
    Then the response status should be 400

  Scenario: Get non-existent product returns 404
    When I GET "/api/products/99999"
    Then the response status should be 404

  Scenario: Delete a product
    Given a product exists with name "Delete Me Product" and price 5.00
    When I DELETE "/api/products/{productId}"
    Then the response status should be 204
