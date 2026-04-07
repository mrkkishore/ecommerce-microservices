package com.ecommerce.notification.controller;

import com.ecommerce.notification.dto.CreateNotificationRequest;
import com.ecommerce.notification.dto.NotificationResponse;
import com.ecommerce.notification.service.NotificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for managing notifications.
 * Exposes endpoints under /api/notifications for sending and
 * retrieving notifications, filtered by user, type, or status.
 */
@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@Slf4j
public class NotificationController {

    private final NotificationService notificationService;

    /**
     * Sends a notification to a user via the specified channel.
     *
     * @param request validated request body containing notification details
     * @return 201 Created with the saved notification data
     */
    @PostMapping
    public ResponseEntity<NotificationResponse> sendNotification(
            @Valid @RequestBody CreateNotificationRequest request) {
        log.info("POST /api/notifications");
        NotificationResponse response = notificationService.sendNotification(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Retrieves a single notification by its ID.
     *
     * @param id the notification's unique identifier
     * @return 200 OK with the notification data, or 404 if not found
     */
    @GetMapping("/{id}")
    public ResponseEntity<NotificationResponse> getNotificationById(@PathVariable Long id) {
        log.info("GET /api/notifications/{}", id);
        return ResponseEntity.ok(notificationService.getNotificationById(id));
    }

    /**
     * Retrieves notifications, optionally filtered by userId, type, or status.
     * Filters are applied in priority order: userId → type → status → all.
     *
     * @param userId optional filter by user ID
     * @param type   optional filter by type (EMAIL, SMS, PUSH)
     * @param status optional filter by status (SENT, FAILED)
     * @return 200 OK with the matching list of notifications
     */
    @GetMapping
    public ResponseEntity<List<NotificationResponse>> getAllNotifications(
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String status) {
        log.info("GET /api/notifications");
        if (userId != null) {
            return ResponseEntity.ok(notificationService.getNotificationsByUserId(userId));
        }
        if (type != null) {
            return ResponseEntity.ok(notificationService.getNotificationsByType(type));
        }
        if (status != null) {
            return ResponseEntity.ok(notificationService.getNotificationsByStatus(status));
        }
        return ResponseEntity.ok(notificationService.getAllNotifications());
    }

    /**
     * Deletes a notification record.
     *
     * @param id the notification's unique identifier
     * @return 204 No Content on success, or 404 if not found
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNotification(@PathVariable Long id) {
        log.info("DELETE /api/notifications/{}", id);
        notificationService.deleteNotification(id);
        return ResponseEntity.noContent().build();
    }
}
