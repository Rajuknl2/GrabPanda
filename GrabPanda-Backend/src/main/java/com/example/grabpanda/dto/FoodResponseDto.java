package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class FoodResponseDto {

    private UUID id;

    private String foodName;

    private String description;

    private BigDecimal price;

    private String imageUrl;

    private boolean available;

    private UUID categoryId;

    private String categoryName;

    private UUID restaurantId;

    private String restaurantName;
}