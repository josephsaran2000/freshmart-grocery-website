package com.grocery.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;
import java.time.LocalDateTime;

@Entity
@Table(name = "subscriptions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Subscription {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private String customerName;
    private String customerAddress;

    // e.g., "Daily", "Weekly"
    private String frequency;

    // e.g., "08:00 AM"
    private String placingTime;

    // e.g., "09:00 AM"
    private String deliveryTime;

    private LocalDateTime createdAt;

    private String status = "ACTIVE"; // ACTIVE, CANCELLED, PAUSED

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "subscription_id")
    private List<SubscriptionItem> items;

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getCreatedAt() {
        return this.createdAt;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getStatus() {
        return this.status;
    }
}
