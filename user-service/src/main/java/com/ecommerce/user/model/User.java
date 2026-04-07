package com.ecommerce.user.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

/**
 * JPA entity representing a user account in the system.
 * Mapped to the "users" table in the database.
 */
@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    /** Auto-generated primary key. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Optional foreign key to the roles table. */
    @Column(name = "role_id")
    private Integer roleId;

    /** Unique username for the account. Cannot be null. */
    @Column(nullable = false, unique = true, length = 100)
    private String username;

    /** Unique email address used for identification. Cannot be null. */
    @Column(nullable = false, unique = true)
    private String email;

    /** Hashed password for authentication. Cannot be null. */
    @Column(nullable = false, columnDefinition = "TEXT")
    private String password;

    /** User's first name. */
    @Column(name = "first_name", length = 100)
    private String firstName;

    /** User's last name. */
    @Column(name = "last_name", length = 100)
    private String lastName;

    /** Contact phone number. */
    @Column(length = 20)
    private String phone;

    /** Whether the account is active. Defaults to true. */
    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;

    /** Timestamp automatically set when the record is first created. */
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    /** Timestamp automatically updated on every save. */
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
