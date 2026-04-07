package com.ecommerce.payment.service;

import com.ecommerce.payment.dto.CreatePaymentRequest;
import com.ecommerce.payment.dto.PaymentResponse;
import com.ecommerce.payment.model.Payment;
import com.ecommerce.payment.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for payment transaction operations.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class PaymentService {

    private final PaymentRepository paymentRepository;

    /**
     * Creates a new payment record in PENDING status.
     *
     * @param request the payment creation payload
     * @return the created payment as a response DTO
     */
    public PaymentResponse createPayment(CreatePaymentRequest request) {
        log.info("Creating payment for order: {}", request.getOrderId());
        Payment payment = Payment.builder()
                .orderId(request.getOrderId())
                .userId(request.getUserId())
                .amount(request.getAmount())
                .paymentMethod(request.getPaymentMethod())
                .currency(request.getCurrency() != null ? request.getCurrency() : "USD")
                .build();
        Payment saved = paymentRepository.save(payment);
        log.info("Payment created with id: {}", saved.getId());
        return toResponse(saved);
    }

    /**
     * Retrieves a payment by its unique ID.
     *
     * @param id the payment's ID
     * @return the payment as a response DTO
     * @throws RuntimeException if no payment exists with the given ID
     */
    @Transactional(readOnly = true)
    public PaymentResponse getPaymentById(Long id) {
        log.info("Fetching payment with id: {}", id);
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with id: " + id));
        return toResponse(payment);
    }

    /**
     * Retrieves the payment associated with a specific order.
     *
     * @param orderId the order's ID
     * @return the payment as a response DTO
     * @throws RuntimeException if no payment exists for the given order
     */
    @Transactional(readOnly = true)
    public PaymentResponse getPaymentByOrderId(Long orderId) {
        log.info("Fetching payment for order: {}", orderId);
        Payment payment = paymentRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("Payment not found for order: " + orderId));
        return toResponse(payment);
    }

    /**
     * Retrieves all payments in the system.
     *
     * @return list of all payments as response DTOs
     */
    @Transactional(readOnly = true)
    public List<PaymentResponse> getAllPayments() {
        log.info("Fetching all payments");
        return paymentRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Retrieves all payments with a specific status.
     *
     * @param status the status string (e.g. "PENDING", "COMPLETED")
     * @return list of matching payments as response DTOs
     */
    @Transactional(readOnly = true)
    public List<PaymentResponse> getPaymentsByStatus(String status) {
        log.info("Fetching payments with status: {}", status);
        Payment.PaymentStatus paymentStatus = Payment.PaymentStatus.valueOf(status.toUpperCase());
        return paymentRepository.findByStatus(paymentStatus).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Processes a PENDING payment by marking it COMPLETED and recording the paid timestamp.
     *
     * @param id the payment's ID
     * @return the updated payment as a response DTO
     * @throws RuntimeException      if no payment exists with the given ID
     * @throws IllegalStateException if the payment is not in PENDING status
     */
    public PaymentResponse processPayment(Long id) {
        log.info("Processing payment: {}", id);
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with id: " + id));
        if (payment.getStatus() != Payment.PaymentStatus.PENDING) {
            throw new IllegalStateException("Payment is not in PENDING state");
        }
        payment.setStatus(Payment.PaymentStatus.COMPLETED);
        payment.setPaidAt(LocalDateTime.now());
        log.info("Payment {} completed", id);
        return toResponse(paymentRepository.save(payment));
    }

    /**
     * Marks a PENDING payment as FAILED.
     *
     * @param id the payment's ID
     * @return the updated payment as a response DTO
     * @throws RuntimeException      if no payment exists with the given ID
     * @throws IllegalStateException if the payment is not in PENDING status
     */
    public PaymentResponse failPayment(Long id) {
        log.info("Failing payment: {}", id);
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with id: " + id));
        if (payment.getStatus() != Payment.PaymentStatus.PENDING) {
            throw new IllegalStateException("Payment is not in PENDING state");
        }
        payment.setStatus(Payment.PaymentStatus.FAILED);
        log.info("Payment {} failed", id);
        return toResponse(paymentRepository.save(payment));
    }

    /**
     * Deletes a payment record.
     *
     * @param id the payment's ID
     * @throws RuntimeException if no payment exists with the given ID
     */
    public void deletePayment(Long id) {
        log.info("Deleting payment with id: {}", id);
        if (!paymentRepository.existsById(id)) {
            throw new RuntimeException("Payment not found with id: " + id);
        }
        paymentRepository.deleteById(id);
        log.info("Payment deleted with id: {}", id);
    }

    private PaymentResponse toResponse(Payment payment) {
        return PaymentResponse.builder()
                .id(payment.getId())
                .orderId(payment.getOrderId())
                .userId(payment.getUserId())
                .amount(payment.getAmount())
                .currency(payment.getCurrency())
                .status(payment.getStatus())
                .paymentMethod(payment.getPaymentMethod())
                .transactionRef(payment.getTransactionRef())
                .paidAt(payment.getPaidAt())
                .createdAt(payment.getCreatedAt())
                .updatedAt(payment.getUpdatedAt())
                .build();
    }
}
