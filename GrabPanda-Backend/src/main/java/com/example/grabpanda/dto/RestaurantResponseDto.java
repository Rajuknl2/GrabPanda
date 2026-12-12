package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalTime;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class RestaurantResponseDto {

    private UUID id;
    private String restaurantName;
    private String description;
    private String imageUrl;
    private String address;
    private String phoneNumber;
    private BigDecimal rating;
    private BigDecimal deliveryFee;
    private LocalTime openingTime;
    private LocalTime closingTime;
}