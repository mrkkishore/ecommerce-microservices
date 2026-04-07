package com.ecommerce.order.converter;

import com.ecommerce.order.model.Order;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/**
 * JPA converter that maps Java's uppercase {@link Order.OrderStatus} enum
 * to the lowercase PostgreSQL {@code order_status} enum values and back.
 */
@Converter
public class OrderStatusConverter implements AttributeConverter<Order.OrderStatus, String> {

    @Override
    public String convertToDatabaseColumn(Order.OrderStatus attribute) {
        return attribute == null ? null : attribute.name().toLowerCase();
    }

    @Override
    public Order.OrderStatus convertToEntityAttribute(String dbData) {
        return dbData == null ? null : Order.OrderStatus.valueOf(dbData.toUpperCase());
    }
}
