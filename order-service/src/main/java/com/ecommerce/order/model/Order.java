package com.ecommerce.order.model;

import com.ecommerce.order.converter.OrderStatusConverter;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * JPA entity representing a customer order.
 * Mapped to the "orders" table in the database.
 * Individual products and quantities are stored in the related
 * {@link OrderItem} entities (order_items table).
 */
@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    /** Auto-generated primary key. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** ID of the user who placed the order. References the user-service. */
    @Column(name = "user_id", nullable = false)
    private Long userId;

    /**
     * Current lifecycle status of the order.
     * Stored as a lowercase string to match the PostgreSQL {@code order_status} enum.
     */
    @Convert(converter = OrderStatusConverter.class)
    @Column(nullable = false)
    @Builder.Default
    private OrderStatus status = OrderStatus.PENDING;

    /** Total price of all line items combined. Maps to the total_amount column. */
    @Column(name = "total_amount", nullable = false, precision = 10, scale = 2)
    private BigDecimal totalPrice;

    /** Optional delivery address for this order. */
    @Column(name = "shipping_address", columnDefinition = "TEXT")
    private String shippingAddress;

    /** Optional notes or special instructions from the customer. */
    @Column(columnDefinition = "TEXT")
    private String notes;

    /** Line items belonging to this order. Cascade all operations. */
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<OrderItem> items = new ArrayList<>();

    /** Timestamp automatically set when the record is first created. */
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /** Timestamp automatically updated on every save. */
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    /**
     * Represents the possible lifecycle states of an order.
     * Values match the PostgreSQL order_status enum (stored lowercase via converter).
     */
    public enum OrderStatus {
        /** Order has been placed but not yet confirmed. */
        PENDING,
        /** Order has been confirmed by the system. */
        CONFIRMED,
        /** Order has been dispatched for delivery. */
        SHIPPED,
        /** Order has been delivered to the customer. */
        DELIVERED,
        /** Order has been cancelled. */
        CANCELLED
    }
}
