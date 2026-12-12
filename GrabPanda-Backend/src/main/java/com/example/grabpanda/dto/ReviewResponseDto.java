
package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class ReviewResponseDto {

    private UUID reviewId;
    private Integer rating;
    private String comment;
    private LocalDateTime createdAt;

    private UUID userId;
    private String username;

    private UUID restaurantId;
    private String restaurantName;

    private UUID foodId;
    private String foodName;
}
