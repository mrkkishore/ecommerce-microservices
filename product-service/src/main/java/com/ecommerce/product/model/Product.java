package com.ecommerce.product.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * JPA entity representing a product in the catalogue.
 * Mapped to the "products" table in the database.
 */
@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    /** Auto-generated primary key. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Optional foreign key to the categories table. */
    @Column(name = "category_id")
    private Integer categoryId;

    /** Name of the product. Cannot be null. */
    @Column(nullable = false)
    private String name;

    /** Optional detailed description of the product. Stored as TEXT. */
    @Column(columnDefinition = "TEXT")
    private String description;

    /** Unit price of the product. Supports up to 10 digits with 2 decimal places. */
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    /** Number of units currently available in inventory. Maps to stock_quantity column. */
    @Column(name = "stock_quantity", nullable = false)
    private Integer stock;

    /** Unique stock-keeping unit identifier. */
    @Column(unique = true, length = 100)
    private String sku;

    /** Whether the product is active and visible. Defaults to true. */
    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;

    /** Timestamp automatically set when the record is first created. */
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /** Timestamp automatically updated on every save. */
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
