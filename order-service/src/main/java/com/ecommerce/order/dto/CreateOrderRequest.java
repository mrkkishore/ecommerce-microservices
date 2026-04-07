package com.ecommerce.order.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request payload for placing a new order.
 * Each request creates one order with a single product line item.
 * The service stores the item details in the order_items table.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateOrderRequest {

    /** ID of the user placing the order. Cannot be null. */
    @NotNull(message = "User ID is required")
    private Long userId;

    /** ID of the product being ordered. Cannot be null. */
    @NotNull(message = "Product ID is required")
    private Long productId;

    /** Number of units to order. Must be at least 1. */
    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1")
    private Integer quantity;

    /** Optional delivery address. */
    private String shippingAddress;

    /** Optional notes or special instructions. */
    private String notes;
}
