package com.ecommerce.payment.controller;

import com.ecommerce.payment.dto.CreatePaymentRequest;
import com.ecommerce.payment.dto.PaymentResponse;
import com.ecommerce.payment.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for managing payment transactions.
 * Exposes endpoints under /api/payments for creating, retrieving,
 * processing, and deleting payments.
 */
@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@Slf4j
public class PaymentController {

    private final PaymentService paymentService;

    /**
     * Creates a new payment record in PENDING status.
     *
     * @param request validated request body containing payment details
     * @return 201 Created with the created payment data
     */
    @PostMapping
    public ResponseEntity<PaymentResponse> createPayment(@Valid @RequestBody CreatePaymentRequest request) {
        log.info("POST /api/payments");
        PaymentResponse response = paymentService.createPayment(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Retrieves a single payment by its ID.
     *
     * @param id the payment's unique identifier
     * @return 200 OK with the payment data, or 404 if not found
     */
    @GetMapping("/{id}")
    public ResponseEntity<PaymentResponse> getPaymentById(@PathVariable Long id) {
        log.info("GET /api/payments/{}", id);
        return ResponseEntity.ok(paymentService.getPaymentById(id));
    }

    /**
     * Retrieves the payment associated with a specific order.
     *
     * @param orderId the order's unique identifier
     * @return 200 OK with the payment data, or 404 if not found
     */
    @GetMapping("/order/{orderId}")
    public ResponseEntity<PaymentResponse> getPaymentByOrderId(@PathVariable Long orderId) {
        log.info("GET /api/payments/order/{}", orderId);
        return ResponseEntity.ok(paymentService.getPaymentByOrderId(orderId));
    }

    /**
     * Retrieves all payments, optionally filtered by status.
     *
     * @param status optional filter by payment status (e.g. PENDING, COMPLETED, FAILED)
     * @return 200 OK with the matching list of payments
     */
    @GetMapping
    public ResponseEntity<List<PaymentResponse>> getAllPayments(
            @RequestParam(required = false) String status) {
        log.info("GET /api/payments");
        if (status != null) {
            return ResponseEntity.ok(paymentService.getPaymentsByStatus(status));
        }
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    /**
     * Processes a PENDING payment, marking it as COMPLETED.
     *
     * @param id the payment's unique identifier
     * @return 200 OK with the updated payment data, or 409 if not in PENDING status
     */
    @PostMapping("/{id}/process")
    public ResponseEntity<PaymentResponse> processPayment(@PathVariable Long id) {
        log.info("POST /api/payments/{}/process", id);
        return ResponseEntity.ok(paymentService.processPayment(id));
    }

    /**
     * Fails a PENDING payment, marking it as FAILED.
     *
     * @param id the payment's unique identifier
     * @return 200 OK with the updated payment data, or 409 if not in PENDING status
     */
    @PostMapping("/{id}/fail")
    public ResponseEntity<PaymentResponse> failPayment(@PathVariable Long id) {
        log.info("POST /api/payments/{}/fail", id);
        return ResponseEntity.ok(paymentService.failPayment(id));
    }

    /**
     * Deletes a payment record.
     *
     * @param id the payment's unique identifier
     * @return 204 No Content on success, or 404 if not found
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable Long id) {
        log.info("DELETE /api/payments/{}", id);
        paymentService.deletePayment(id);
        return ResponseEntity.noContent().build();
    }
}
