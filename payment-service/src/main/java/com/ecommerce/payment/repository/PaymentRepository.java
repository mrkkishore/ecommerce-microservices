package com.ecommerce.payment.repository;

import com.ecommerce.payment.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for performing CRUD operations on Payment entities.
 * Extends JpaRepository to inherit standard database operations.
 */
@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    /**
     * Finds the payment associated with a specific order.
     *
     * @param orderId the order's ID
     * @return an Optional containing the payment if found, or empty if not
     */
    Optional<Payment> findByOrderId(Long orderId);

    /**
     * Finds all payments with a specific processing status.
     *
     * @param status the payment status to filter by
     * @return list of payments matching the status
     */
    List<Payment> findByStatus(Payment.PaymentStatus status);

    /**
     * Finds all payments made using a specific payment method.
     *
     * @param paymentMethod the payment method string (e.g. "CREDIT_CARD")
     * @return list of payments using that method
     */
    List<Payment> findByPaymentMethod(String paymentMethod);
}
