package com.ecommerce.product.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

/**
 * Request payload for creating or updating a product.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateProductRequest {

    /** Name of the product. Cannot be blank. */
    @NotBlank(message = "Product name is required")
    private String name;

    /** Optional description of the product. */
    private String description;

    /** Price of the product. Must be greater than 0. */
    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.01", message = "Price must be greater than 0")
    private BigDecimal price;

    /** Initial stock quantity. Cannot be negative. */
    @NotNull(message = "Stock is required")
    @Min(value = 0, message = "Stock cannot be negative")
    private Integer stock;

    /** Optional SKU (Stock Keeping Unit) identifier. */
    private String sku;

    /** Optional category ID. */
    private Integer categoryId;

    /** Whether the product is active. Defaults to true if not provided. */
    private Boolean isActive;
}
