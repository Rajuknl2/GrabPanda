package com.example.grabpanda.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@Setter
public class FoodRequestDto {

    private String foodName;

    private String description;

    private BigDecimal price;

    private String imageUrl;

    private boolean available = true;

    private UUID categoryId;

    private UUID restaurantId;
}