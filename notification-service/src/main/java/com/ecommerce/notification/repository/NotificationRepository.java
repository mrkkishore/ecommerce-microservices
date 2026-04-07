package com.ecommerce.notification.repository;

import com.ecommerce.notification.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for performing CRUD operations on Notification entities.
 * Extends JpaRepository to inherit standard database operations.
 */
@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    /**
     * Finds all notifications sent to a specific user.
     *
     * @param userId the user's ID
     * @return list of notifications for the user
     */
    List<Notification> findByUserId(Long userId);

    /**
     * Finds all notifications of a specific delivery type.
     *
     * @param type the notification type (EMAIL, SMS, PUSH)
     * @return list of notifications of the given type
     */
    List<Notification> findByType(Notification.NotificationType type);

    /**
     * Finds all notifications with a specific delivery status.
     *
     * @param status the notification status (SENT, FAILED)
     * @return list of notifications with the given status
     */
    List<Notification> findByStatus(Notification.NotificationStatus status);

    /**
     * Finds all notifications for a specific user filtered by type.
     *
     * @param userId the user's ID
     * @param type   the notification type to filter by
     * @return list of matching notifications
     */
    List<Notification> findByUserIdAndType(Long userId, Notification.NotificationType type);
}
