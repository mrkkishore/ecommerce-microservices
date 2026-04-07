package com.ecommerce.order.client;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.time.LocalDateTime;

/**
 * Feign client for communicating with the user-service.
 * Used by the order-service to validate that a user exists before placing an order.
 */
@FeignClient(name = "user-service", url = "${user-service.url}")
public interface UserClient {

    /**
     * Fetches a user by their ID from the user-service.
     *
     * @param id the user's unique identifier
     * @return the user details as a lightweight response object
     */
    @GetMapping("/api/users/{id}")
    UserResponse getUserById(@PathVariable("id") Long id);

    /**
     * Lightweight DTO representing the user data returned by the user-service.
     * Contains only the fields needed by the order-service.
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    class UserResponse {
        /** Unique identifier of the user. */
        private Long id;
        /** Username of the user. */
        private String username;
        /** Email address of the user. */
        private String email;
        /** Timestamp when the user was created. */
        private LocalDateTime createdAt;
    }
}
