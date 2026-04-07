package com.ecommerce.notification.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request payload for sending a notification to a user.
 * Valid types: EMAIL, SMS, PUSH, IN_APP
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateNotificationRequest {

    /** ID of the user to notify. Cannot be null. */
    @NotNull(message = "User ID is required")
    private Long userId;

    /** The message content to send. Cannot be blank. */
    @NotBlank(message = "Message is required")
    private String message;

    /** Delivery channel: EMAIL, SMS, PUSH, or IN_APP. Cannot be blank. */
    @NotBlank(message = "Type is required (EMAIL, SMS, PUSH, IN_APP)")
    private String type;

    /** Optional subject line (primarily used for EMAIL notifications). */
    private String subject;
}
