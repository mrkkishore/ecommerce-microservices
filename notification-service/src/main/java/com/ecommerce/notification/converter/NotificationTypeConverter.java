package com.ecommerce.notification.converter;

import com.ecommerce.notification.model.Notification;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/**
 * JPA converter that maps Java's uppercase {@link Notification.NotificationType} enum
 * to the lowercase PostgreSQL {@code notification_type} enum values and back.
 * Handles IN_APP ↔ "in_app" mapping.
 */
@Converter
public class NotificationTypeConverter implements AttributeConverter<Notification.NotificationType, String> {

    @Override
    public String convertToDatabaseColumn(Notification.NotificationType attribute) {
        return attribute == null ? null : attribute.name().toLowerCase();
    }

    @Override
    public Notification.NotificationType convertToEntityAttribute(String dbData) {
        return dbData == null ? null : Notification.NotificationType.valueOf(dbData.toUpperCase());
    }
}
