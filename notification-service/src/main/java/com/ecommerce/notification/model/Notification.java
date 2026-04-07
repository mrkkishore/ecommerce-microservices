package com.ecommerce.notification.model;

import com.ecommerce.notification.converter.NotificationStatusConverter;
import com.ecommerce.notification.converter.NotificationTypeConverter;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

/**
 * JPA entity representing a notification sent to a user.
 * Mapped to the "notifications" table in the database.
 */
@Entity
@Table(name = "notifications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    /** Auto-generated primary key. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** ID of the user this notification was sent to. */
    @Column(name = "user_id", nullable = false)
    private Long userId;

    /** Optional foreign key to the notification_templates table. */
    @Column(name = "template_id")
    private Integer templateId;

    /**
     * Delivery channel for this notification.
     * Stored as lowercase to match the PostgreSQL {@code notification_type} enum.
     */
    @Convert(converter = NotificationTypeConverter.class)
    @Column(nullable = false)
    private NotificationType type;

    /**
     * Delivery outcome of this notification.
     * Stored as lowercase to match the PostgreSQL {@code notification_status} enum.
     */
    @Convert(converter = NotificationStatusConverter.class)
    @Column(nullable = false)
    @Builder.Default
    private NotificationStatus status = NotificationStatus.PENDING;

    /** Optional subject line (useful for EMAIL notifications). */
    private String subject;

    /** Content of the notification message. Maps to the "body" column. */
    @Column(name = "body", nullable = false, columnDefinition = "TEXT")
    private String message;

    /** Timestamp when the notification was dispatched. */
    @Column(name = "sent_at")
    private LocalDateTime sentAt;

    /** Timestamp when the notification was read by the user. */
    @Column(name = "read_at")
    private LocalDateTime readAt;

    /** Timestamp automatically set when the record is first created. */
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /**
     * Represents the delivery channel for a notification.
     * Values match the PostgreSQL notification_type enum (stored lowercase via converter).
     */
    public enum NotificationType {
        /** Notification sent via email. */
        EMAIL,
        /** Notification sent via SMS. */
        SMS,
        /** Notification sent as a push notification. */
        PUSH,
        /** Notification delivered as an in-app alert. */
        IN_APP
    }

    /**
     * Represents the delivery outcome of a notification.
     * Values match the PostgreSQL notification_status enum (stored lowercase via converter).
     */
    public enum NotificationStatus {
        /** Notification is queued but not yet dispatched. */
        PENDING,
        /** Notification was successfully dispatched. */
        SENT,
        /** Notification dispatch failed. */
        FAILED,
        /** Notification has been read by the user. */
        READ
    }
}
