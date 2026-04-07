package com.ecommerce.payment.model;

import com.ecommerce.payment.converter.PaymentStatusConverter;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * JPA entity representing a payment transaction.
 * Mapped to the "payments" table in the database.
 */
@Entity
@Table(name = "payments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {

    /** Auto-generated primary key. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** ID of the order this payment belongs to. */
    @Column(name = "order_id", nullable = false)
    private Long orderId;

    /** ID of the user making the payment. */
    @Column(name = "user_id", nullable = false)
    private Long userId;

    /**
     * Payment method used (e.g. credit_card, debit_card, paypal, bank_transfer, crypto).
     * Stored as a String matching the PostgreSQL {@code payment_method} enum values.
     */
    @Column(name = "method", nullable = false)
    private String paymentMethod;

    /**
     * Current processing status of the payment.
     * Stored as lowercase to match the PostgreSQL {@code payment_status} enum.
     */
    @Convert(converter = PaymentStatusConverter.class)
    @Column(nullable = false)
    @Builder.Default
    private PaymentStatus status = PaymentStatus.PENDING;

    /** Payment amount. Supports up to 10 digits with 2 decimal places. */
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;

    /** Currency code (e.g. USD). Defaults to USD. */
    @Column(length = 10)
    @Builder.Default
    private String currency = "USD";

    /** External transaction reference from the payment gateway. */
    @Column(name = "transaction_ref")
    private String transactionRef;

    /** Timestamp when the payment was successfully processed. */
    @Column(name = "paid_at")
    private LocalDateTime paidAt;

    /** Timestamp automatically set when the record is first created. */
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /** Timestamp automatically updated on every save. */
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    /**
     * Represents the possible processing states of a payment.
     * Values match the PostgreSQL payment_status enum (stored lowercase via converter).
     */
    public enum PaymentStatus {
        /** Payment has been created but not yet processed. */
        PENDING,
        /** Payment was successfully processed. */
        COMPLETED,
        /** Payment processing failed. */
        FAILED,
        /** Payment was refunded. */
        REFUNDED
    }
}
