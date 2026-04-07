package com.ecommerce.product.controller;

import com.ecommerce.product.dto.CreateProductRequest;
import com.ecommerce.product.dto.ProductResponse;
import com.ecommerce.product.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for managing the product catalogue.
 * Exposes endpoints under /api/products for creating, retrieving,
 * updating, and deleting products, as well as adjusting stock levels.
 */
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@Slf4j
public class ProductController {

    private final ProductService productService;

    /**
     * Creates a new product in the catalogue.
     *
     * @param request validated request body containing product details
     * @return 201 Created with the created product data
     */
    @PostMapping
    public ResponseEntity<ProductResponse> createProduct(@Valid @RequestBody CreateProductRequest request) {
        log.info("POST /api/products");
        ProductResponse response = productService.createProduct(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Retrieves a single product by its ID.
     *
     * @param id the product's unique identifier
     * @return 200 OK with the product data, or 404 if not found
     */
    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable Long id) {
        log.info("GET /api/products/{}", id);
        return ResponseEntity.ok(productService.getProductById(id));
    }

    /**
     * Retrieves all products, optionally filtered by name.
     *
     * @param name optional search term to filter products by name
     * @return 200 OK with a list of matching products
     */
    @GetMapping
    public ResponseEntity<List<ProductResponse>> getAllProducts(
            @RequestParam(required = false) String name) {
        log.info("GET /api/products");
        if (name != null && !name.isBlank()) {
            return ResponseEntity.ok(productService.searchByName(name));
        }
        return ResponseEntity.ok(productService.getAllProducts());
    }

    /**
     * Updates an existing product's details.
     *
     * @param id      the ID of the product to update
     * @param request validated request body with updated product details
     * @return 200 OK with the updated product data, or 404 if not found
     */
    @PutMapping("/{id}")
    public ResponseEntity<ProductResponse> updateProduct(@PathVariable Long id,
                                                          @Valid @RequestBody CreateProductRequest request) {
        log.info("PUT /api/products/{}", id);
        return ResponseEntity.ok(productService.updateProduct(id, request));
    }

    /**
     * Adjusts the stock quantity of a product by a given delta.
     * Use a positive value to add stock and a negative value to deduct.
     *
     * @param id       the ID of the product
     * @param quantity the amount to add (positive) or deduct (negative)
     * @return 200 OK with the updated product data, or 400 if stock would go below zero
     */
    @PatchMapping("/{id}/stock")
    public ResponseEntity<ProductResponse> updateStock(@PathVariable Long id,
                                                        @RequestParam Integer quantity) {
        log.info("PATCH /api/products/{}/stock - quantity: {}", id, quantity);
        return ResponseEntity.ok(productService.updateStock(id, quantity));
    }

    /**
     * Deletes a product from the catalogue.
     *
     * @param id the ID of the product to delete
     * @return 204 No Content on success, or 404 if not found
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        log.info("DELETE /api/products/{}", id);
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
}
