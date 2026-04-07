package com.ecommerce.payment.converter;

import com.ecommerce.payment.model.Payment;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/**
 * JPA converter that maps Java's uppercase {@link Payment.PaymentStatus} enum
 * to the lowercase PostgreSQL {@code payment_status} enum values and back.
 */
@Converter
public class PaymentStatusConverter implements AttributeConverter<Payment.PaymentStatus, String> {

    @Override
    public String convertToDatabaseColumn(Payment.PaymentStatus attribute) {
        return attribute == null ? null : attribute.name().toLowerCase();
    }

    @Override
    public Payment.PaymentStatus convertToEntityAttribute(String dbData) {
        return dbData == null ? null : Payment.PaymentStatus.valueOf(dbData.toUpperCase());
    }
}
