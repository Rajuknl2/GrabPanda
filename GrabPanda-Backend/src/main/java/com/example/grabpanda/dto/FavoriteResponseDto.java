
package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class FavoriteResponseDto {
    private UUID favoriteId;
    private UUID restaurantId;
    private String restaurantName;
    private String description;
    private String imageUrl;
    private String address;
    private BigDecimal rating;
    private BigDecimal deliveryFee;
}