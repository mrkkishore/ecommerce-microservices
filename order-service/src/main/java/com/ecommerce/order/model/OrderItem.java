package com.ecommerce.order.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

/**
 * JPA entity representing a single line item within an order.
 * Mapped to the "order_items" table in the database.
 * Each OrderItem belongs to one Order and references one product.
 */
@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItem {

    /** Auto-generated primary key. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** The parent order this item belongs to. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id")
    private Order order;

    /** ID of the product being ordered. References the product-service. */
    @Column(name = "product_id", nullable = false)
    private Long productId;

    /** Snapshot of the product name at the time of ordering. */
    @Column(name = "product_name", nullable = false)
    private String productName;

    /** Number of units ordered. Must be at least 1. */
    @Column(nullable = false)
    private Integer quantity;

    /** Price per unit at the time of ordering. */
    @Column(name = "unit_price", nullable = false, precision = 10, scale = 2)
    private BigDecimal unitPrice;

    /**
     * Computed subtotal (quantity × unit_price).
     * This is a generated column in PostgreSQL — never insert/update it directly.
     */
    @Column(insertable = false, updatable = false, precision = 10, scale = 2)
    private BigDecimal subtotal;
}
