package com.example.grabpanda.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalTime;

@Entity
@Setter
@Getter
@NoArgsConstructor
@Table(name = "restaurants")
public class Restaurant extends IdClass {

    @Column(nullable = false)
    private String restaurantName;

    private String description;

    private String imageUrl;

    private String address;

    private String phoneNumber;

    private BigDecimal rating;

    private BigDecimal deliveryFee;

    private LocalTime openingTime;

    private LocalTime closingTime;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;
}