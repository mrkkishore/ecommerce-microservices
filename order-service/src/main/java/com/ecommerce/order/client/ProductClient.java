package com.ecommerce.order.client;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Feign client for communicating with the product-service.
 * Used by the order-service to validate product availability
 * and to adjust stock when an order is placed or cancelled.
 */
@FeignClient(name = "product-service", url = "${product-service.url}")
public interface ProductClient {

    /**
     * Fetches a product by its ID from the product-service.
     *
     * @param id the product's unique identifier
     * @return the product details including current stock and price
     */
    @GetMapping("/api/products/{id}")
    ProductResponse getProductById(@PathVariable("id") Long id);

    /**
     * Adjusts the stock of a product by a given delta.
     * Pass a negative value to deduct stock when an order is placed,
     * or a positive value to restore stock when an order is cancelled.
     *
     * @param id       the product's unique identifier
     * @param quantity the stock delta (positive to add, negative to deduct)
     * @return the updated product details
     */
    @PatchMapping("/api/products/{id}/stock")
    ProductResponse updateStock(@PathVariable("id") Long id, @RequestParam Integer quantity);

    /**
     * Lightweight DTO representing the product data returned by the product-service.
     * Contains only the fields needed by the order-service.
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    class ProductResponse {
        /** Unique identifier of the product. */
        private Long id;
        /** Name of the product. */
        private String name;
        /** Description of the product. */
        private String description;
        /** Unit price of the product. */
        private BigDecimal price;
        /** Current available stock. */
        private Integer stock;
        /** Timestamp when the product was created. */
        private LocalDateTime createdAt;
    }
}
