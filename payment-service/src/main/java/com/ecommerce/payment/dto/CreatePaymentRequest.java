package com.ecommerce.payment.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

/**
 * Request payload for creating a new payment.
 * Valid payment methods: credit_card, debit_card, paypal, bank_transfer, crypto
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreatePaymentRequest {

    /** ID of the order this payment is for. Cannot be null. */
    @NotNull(message = "Order ID is required")
    private Long orderId;

    /** ID of the user making the payment. Cannot be null. */
    @NotNull(message = "User ID is required")
    private Long userId;

    /** Payment amount. Must be greater than 0. */
    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    private BigDecimal amount;

    /**
     * Payment method. Must be one of the PostgreSQL payment_method enum values:
     * credit_card, debit_card, paypal, bank_transfer, crypto
     */
    @NotBlank(message = "Payment method is required")
    private String paymentMethod;

    /** Currency code. Defaults to USD if not provided. */
    private String currency;
}
