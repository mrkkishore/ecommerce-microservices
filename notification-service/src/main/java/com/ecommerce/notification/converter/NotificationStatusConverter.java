package com.ecommerce.notification.converter;

import com.ecommerce.notification.model.Notification;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/**
 * JPA converter that maps Java's uppercase {@link Notification.NotificationStatus} enum
 * to the lowercase PostgreSQL {@code notification_status} enum values and back.
 */
@Converter
public class NotificationStatusConverter implements AttributeConverter<Notification.NotificationStatus, String> {

    @Override
    public String convertToDatabaseColumn(Notification.NotificationStatus attribute) {
        return attribute == null ? null : attribute.name().toLowerCase();
    }

    @Override
    public Notification.NotificationStatus convertToEntityAttribute(String dbData) {
        return dbData == null ? null : Notification.NotificationStatus.valueOf(dbData.toUpperCase());
    }
}
