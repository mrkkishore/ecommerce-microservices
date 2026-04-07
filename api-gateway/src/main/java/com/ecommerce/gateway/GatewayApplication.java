package com.ecommerce.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the API Gateway service.
 *
 * <p>The gateway acts as the single entry point for all client requests,
 * routing them to the appropriate downstream microservice based on the
 * request path. It also handles cross-cutting concerns such as CORS.</p>
 *
 * <p>Route mappings (configured in application.yml):</p>
 * <ul>
 *   <li>/api/users/**       → user-service (port 8081)</li>
 *   <li>/api/products/**    → product-service (port 8082)</li>
 *   <li>/api/orders/**      → order-service (port 8083)</li>
 *   <li>/api/payments/**    → payment-service (port 8084)</li>
 *   <li>/api/notifications/**→ notification-service (port 8085)</li>
 * </ul>
 */
@SpringBootApplication
public class GatewayApplication {

    /**
     * Starts the API Gateway Spring Boot application.
     *
     * @param args command-line arguments passed to the application
     */
    public static void main(String[] args) {
        SpringApplication.run(GatewayApplication.class, args);
    }
}
