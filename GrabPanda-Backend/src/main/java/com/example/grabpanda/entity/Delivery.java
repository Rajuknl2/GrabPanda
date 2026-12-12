package com.example.grabpanda.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "deliveries")
@Getter
@Setter
@NoArgsConstructor
public class Delivery extends IdClass {

    @Enumerated(EnumType.STRING)
    private OrderStatus orderStatus;

    private LocalDateTime pickupTime;

    private LocalDateTime deliveryTime;

    private BigDecimal currentLatitude;

    private BigDecimal currentLongitude;

    @ManyToOne
    @JoinColumn(name = "rider_id")
    private User rider;

    @OneToOne
    @JoinColumn(name = "order_id", unique = true)
    private Order order;
}