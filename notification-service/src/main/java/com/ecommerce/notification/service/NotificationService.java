package com.ecommerce.notification.service;

import com.ecommerce.notification.dto.CreateNotificationRequest;
import com.ecommerce.notification.dto.NotificationResponse;
import com.ecommerce.notification.model.Notification;
import com.ecommerce.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for notification operations.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class NotificationService {

    private final NotificationRepository notificationRepository;

    /**
     * Sends a notification to a user via the specified channel and saves the result.
     *
     * @param request the notification request payload
     * @return the saved notification as a response DTO
     * @throws IllegalArgumentException if the type string is not a valid NotificationType
     */
    public NotificationResponse sendNotification(CreateNotificationRequest request) {
        log.info("Sending {} notification to user: {}", request.getType(), request.getUserId());
        Notification.NotificationType type = Notification.NotificationType.valueOf(request.getType().toUpperCase());

        Notification.NotificationStatus status = dispatchNotification(type, request.getMessage());

        LocalDateTime sentAt = status == Notification.NotificationStatus.SENT ? LocalDateTime.now() : null;

        Notification notification = Notification.builder()
                .userId(request.getUserId())
                .message(request.getMessage())
                .subject(request.getSubject())
                .type(type)
                .status(status)
                .sentAt(sentAt)
                .build();

        Notification saved = notificationRepository.save(notification);
        log.info("Notification saved with id: {}", saved.getId());
        return toResponse(saved);
    }

    /**
     * Simulates dispatching a notification. Returns SENT on success, FAILED otherwise.
     */
    private Notification.NotificationStatus dispatchNotification(
            Notification.NotificationType type, String message) {
        try {
            switch (type) {
                case EMAIL  -> log.info("[EMAIL DISPATCH] {}", message);
                case SMS    -> log.info("[SMS DISPATCH] {}", message);
                case PUSH   -> log.info("[PUSH DISPATCH] {}", message);
                case IN_APP -> log.info("[IN_APP DISPATCH] {}", message);
            }
            return Notification.NotificationStatus.SENT;
        } catch (Exception e) {
            log.error("Failed to dispatch {} notification: {}", type, e.getMessage());
            return Notification.NotificationStatus.FAILED;
        }
    }

    /**
     * Retrieves a notification by its unique ID.
     *
     * @param id the notification's ID
     * @return the notification as a response DTO
     * @throws RuntimeException if no notification exists with the given ID
     */
    @Transactional(readOnly = true)
    public NotificationResponse getNotificationById(Long id) {
        log.info("Fetching notification with id: {}", id);
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found with id: " + id));
        return toResponse(notification);
    }

    /**
     * Retrieves all notifications in the system.
     *
     * @return list of all notifications as response DTOs
     */
    @Transactional(readOnly = true)
    public List<NotificationResponse> getAllNotifications() {
        log.info("Fetching all notifications");
        return notificationRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Retrieves all notifications sent to a specific user.
     *
     * @param userId the user's ID
     * @return list of notifications for the user
     */
    @Transactional(readOnly = true)
    public List<NotificationResponse> getNotificationsByUserId(Long userId) {
        log.info("Fetching notifications for user: {}", userId);
        return notificationRepository.findByUserId(userId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Retrieves all notifications of a specific delivery type.
     *
     * @param type the type string (EMAIL, SMS, PUSH, IN_APP)
     * @return list of matching notifications as response DTOs
     */
    @Transactional(readOnly = true)
    public List<NotificationResponse> getNotificationsByType(String type) {
        log.info("Fetching notifications of type: {}", type);
        Notification.NotificationType notificationType = Notification.NotificationType.valueOf(type.toUpperCase());
        return notificationRepository.findByType(notificationType).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Retrieves all notifications with a specific delivery status.
     *
     * @param status the status string (PENDING, SENT, FAILED, READ)
     * @return list of matching notifications as response DTOs
     */
    @Transactional(readOnly = true)
    public List<NotificationResponse> getNotificationsByStatus(String status) {
        log.info("Fetching notifications with status: {}", status);
        Notification.NotificationStatus notificationStatus = Notification.NotificationStatus.valueOf(status.toUpperCase());
        return notificationRepository.findByStatus(notificationStatus).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Deletes a notification record.
     *
     * @param id the notification's ID
     * @throws RuntimeException if no notification exists with the given ID
     */
    public void deleteNotification(Long id) {
        log.info("Deleting notification with id: {}", id);
        if (!notificationRepository.existsById(id)) {
            throw new RuntimeException("Notification not found with id: " + id);
        }
        notificationRepository.deleteById(id);
        log.info("Notification deleted with id: {}", id);
    }

    private NotificationResponse toResponse(Notification notification) {
        return NotificationResponse.builder()
                .id(notification.getId())
                .userId(notification.getUserId())
                .templateId(notification.getTemplateId())
                .subject(notification.getSubject())
                .message(notification.getMessage())
                .type(notification.getType())
                .status(notification.getStatus())
                .sentAt(notification.getSentAt())
                .readAt(notification.getReadAt())
                .createdAt(notification.getCreatedAt())
                .build();
    }
}
