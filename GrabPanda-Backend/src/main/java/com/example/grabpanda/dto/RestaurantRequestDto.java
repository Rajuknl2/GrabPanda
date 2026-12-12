package com.example.grabpanda.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalTime;

@Getter
@Setter
public class RestaurantRequestDto {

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