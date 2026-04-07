package com.ecommerce.order.service;

import com.ecommerce.order.client.ProductClient;
import com.ecommerce.order.client.UserClient;
import com.ecommerce.order.dto.CreateOrderRequest;
import com.ecommerce.order.dto.OrderResponse;
import com.ecommerce.order.model.Order;
import com.ecommerce.order.model.OrderItem;
import com.ecommerce.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for order management operations.
 * Coordinates with user-service and product-service via Feign clients
 * to validate data and manage stock levels during order lifecycle events.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserClient userClient;
    private final ProductClient productClient;

    /**
     * Places a new order. Validates the user and product, checks stock,
     * deducts the ordered quantity, then persists the Order and its OrderItem
     * to the orders and order_items tables respectively.
     *
     * @param request the order creation payload
     * @return the created order as a response DTO
     * @throws IllegalArgumentException if the product has insufficient stock
     */
    public OrderResponse createOrder(CreateOrderRequest request) {
        log.info("Creating order for user: {} product: {}", request.getUserId(), request.getProductId());

        // Validate user exists
        UserClient.UserResponse user = userClient.getUserById(request.getUserId());
        log.info("Validated user: {}", user.getEmail());

        // Validate product and check stock
        ProductClient.ProductResponse product = productClient.getProductById(request.getProductId());
        if (product.getStock() < request.getQuantity()) {
            throw new IllegalArgumentException("Insufficient stock. Available: " + product.getStock()
                    + ", Requested: " + request.getQuantity());
        }

        // Calculate total
        BigDecimal unitPrice = product.getPrice();
        BigDecimal totalAmount = unitPrice.multiply(BigDecimal.valueOf(request.getQuantity()));

        // Deduct stock
        productClient.updateStock(request.getProductId(), -request.getQuantity());
        log.info("Stock updated for product: {}", request.getProductId());

        // Build order
        Order order = Order.builder()
                .userId(request.getUserId())
                .totalPrice(totalAmount)
                .shippingAddress(request.getShippingAddress())
                .notes(request.getNotes())
                .build();

        // Build the single line item
        OrderItem item = OrderItem.builder()
                .order(order)
                .productId(request.getProductId())
                .productName(product.getName())
                .quantity(request.getQuantity())
                .unitPrice(unitPrice)
                .build();

        order.getItems().add(item);

        Order saved = orderRepository.save(order);
        log.info("Order created with id: {}", saved.getId());
        return toResponse(saved);
    }

    /**
     * Retrieves an order by its unique ID.
     *
     * @param id the order's ID
     * @return the order as a response DTO
     * @throws RuntimeException if no order exists with the given ID
     */
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long id) {
        log.info("Fetching order with id: {}", id);
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        return toResponse(order);
    }

    /**
     * Retrieves all orders in the system.
     *
     * @return list of all orders as response DTOs
     */
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders() {
        log.info("Fetching all orders");
        return orderRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Retrieves all orders placed by a specific user.
     *
     * @param userId the user's ID
     * @return list of orders belonging to the user
     */
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByUserId(Long userId) {
        log.info("Fetching orders for user: {}", userId);
        return orderRepository.findByUserId(userId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Retrieves all orders with a specific status.
     *
     * @param status the status string (e.g. "PENDING", "SHIPPED")
     * @return list of matching orders as response DTOs
     */
    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByStatus(String status) {
        log.info("Fetching orders with status: {}", status);
        Order.OrderStatus orderStatus = Order.OrderStatus.valueOf(status.toUpperCase());
        return orderRepository.findByStatus(orderStatus).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Updates the status of an existing order.
     * Restores product stock if the order transitions to CANCELLED.
     *
     * @param id     the ID of the order to update
     * @param status the new status string
     * @return the updated order as a response DTO
     * @throws RuntimeException if no order exists with the given ID
     */
    public OrderResponse updateOrderStatus(Long id, String status) {
        log.info("Updating order {} status to {}", id, status);
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        Order.OrderStatus newStatus = Order.OrderStatus.valueOf(status.toUpperCase());

        // Restore stock for each item if cancelling
        if (newStatus == Order.OrderStatus.CANCELLED
                && order.getStatus() != Order.OrderStatus.CANCELLED) {
            order.getItems().forEach(item ->
                    productClient.updateStock(item.getProductId(), item.getQuantity()));
            log.info("Stock restored for cancelled order: {}", id);
        }

        order.setStatus(newStatus);
        return toResponse(orderRepository.save(order));
    }

    /**
     * Deletes an order and restores stock if the order was still active.
     *
     * @param id the ID of the order to delete
     * @throws RuntimeException if no order exists with the given ID
     */
    public void deleteOrder(Long id) {
        log.info("Deleting order with id: {}", id);
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        if (order.getStatus() != Order.OrderStatus.CANCELLED
                && order.getStatus() != Order.OrderStatus.DELIVERED) {
            order.getItems().forEach(item ->
                    productClient.updateStock(item.getProductId(), item.getQuantity()));
        }
        orderRepository.deleteById(id);
        log.info("Order deleted with id: {}", id);
    }

    private OrderResponse toResponse(Order order) {
        List<OrderResponse.OrderItemResponse> itemResponses = order.getItems().stream()
                .map(item -> OrderResponse.OrderItemResponse.builder()
                        .id(item.getId())
                        .productId(item.getProductId())
                        .productName(item.getProductName())
                        .quantity(item.getQuantity())
                        .unitPrice(item.getUnitPrice())
                        .subtotal(item.getSubtotal())
                        .build())
                .collect(Collectors.toList());

        return OrderResponse.builder()
                .id(order.getId())
                .userId(order.getUserId())
                .status(order.getStatus())
                .totalPrice(order.getTotalPrice())
                .shippingAddress(order.getShippingAddress())
                .notes(order.getNotes())
                .items(itemResponses)
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .build();
    }
}
