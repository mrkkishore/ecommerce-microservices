package com.ecommerce.order.controller;

import com.ecommerce.order.dto.CreateOrderRequest;
import com.ecommerce.order.dto.OrderResponse;
import com.ecommerce.order.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for managing customer orders.
 * Exposes endpoints under /api/orders for placing, retrieving,
 * updating, and cancelling orders.
 */
@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Slf4j
public class OrderController {

    private final OrderService orderService;

    /**
     * Places a new order. Validates the user and product exist,
     * checks stock availability, and deducts stock on success.
     *
     * @param request validated request body containing order details
     * @return 201 Created with the created order data
     */
    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(@Valid @RequestBody CreateOrderRequest request) {
        log.info("POST /api/orders");
        OrderResponse response = orderService.createOrder(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Retrieves a single order by its ID.
     *
     * @param id the order's unique identifier
     * @return 200 OK with the order data, or 404 if not found
     */
    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getOrderById(@PathVariable Long id) {
        log.info("GET /api/orders/{}", id);
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    /**
     * Retrieves orders, optionally filtered by userId or status.
     * If both are absent, all orders are returned.
     *
     * @param userId optional filter by user ID
     * @param status optional filter by order status (e.g. PENDING, SHIPPED)
     * @return 200 OK with the matching list of orders
     */
    @GetMapping
    public ResponseEntity<List<OrderResponse>> getAllOrders(
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) String status) {
        log.info("GET /api/orders");
        if (userId != null) {
            return ResponseEntity.ok(orderService.getOrdersByUserId(userId));
        }
        if (status != null) {
            return ResponseEntity.ok(orderService.getOrdersByStatus(status));
        }
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    /**
     * Updates the status of an existing order.
     * Restores product stock if the order is being cancelled.
     *
     * @param id     the ID of the order to update
     * @param status the new status value (e.g. CONFIRMED, SHIPPED, CANCELLED)
     * @return 200 OK with the updated order data, or 404 if not found
     */
    @PatchMapping("/{id}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(@PathVariable Long id,
                                                            @RequestParam String status) {
        log.info("PATCH /api/orders/{}/status - {}", id, status);
        return ResponseEntity.ok(orderService.updateOrderStatus(id, status));
    }

    /**
     * Deletes an order and restores product stock if the order was still active.
     *
     * @param id the ID of the order to delete
     * @return 204 No Content on success, or 404 if not found
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        log.info("DELETE /api/orders/{}", id);
        orderService.deleteOrder(id);
        return ResponseEntity.noContent().build();
    }
}
