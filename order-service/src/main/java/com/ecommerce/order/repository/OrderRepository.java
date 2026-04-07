package com.ecommerce.order.repository;

import com.ecommerce.order.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for performing CRUD operations on Order entities.
 * Extends JpaRepository to inherit standard database operations.
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    /**
     * Finds all orders placed by a specific user.
     *
     * @param userId the user's ID
     * @return list of orders belonging to the user
     */
    List<Order> findByUserId(Long userId);

    /**
     * Finds all orders with a specific status.
     *
     * @param status the order status to filter by
     * @return list of orders matching the status
     */
    List<Order> findByStatus(Order.OrderStatus status);

    /**
     * Finds all orders for a specific user filtered by status.
     *
     * @param userId the user's ID
     * @param status the order status to filter by
     * @return list of matching orders
     */
    List<Order> findByUserIdAndStatus(Long userId, Order.OrderStatus status);
}
