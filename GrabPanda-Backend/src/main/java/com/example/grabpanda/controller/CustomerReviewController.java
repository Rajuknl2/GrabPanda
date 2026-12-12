
package com.example.grabpanda.controller;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.ReviewRequestDto;
import com.example.grabpanda.dto.ReviewResponseDto;
import com.example.grabpanda.entity.User;
import com.example.grabpanda.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/customer/reviews")
@RequiredArgsConstructor
public class CustomerReviewController {

    private final ReviewService reviewService;
    private final UserDao userDao;

    @PostMapping("/restaurant/{restaurantId}")
    public ResponseEntity<ReviewResponseDto> createRestaurantReview(
            @PathVariable UUID restaurantId,
            @Valid @RequestBody ReviewRequestDto request,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.status(HttpStatus.CREATED).body(
                reviewService.createRestaurantReview(
                        user, restaurantId, request));
    }

    @PostMapping("/food/{foodId}")
    public ResponseEntity<ReviewResponseDto> createFoodReview(
            @PathVariable UUID foodId,
            @Valid @RequestBody ReviewRequestDto request,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.status(HttpStatus.CREATED).body(
                reviewService.createFoodReview(user, foodId, request));
    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<ReviewResponseDto>> getRestaurantReviews(
            @PathVariable UUID restaurantId) {

        return ResponseEntity.ok(
                reviewService.getRestaurantReviews(restaurantId));
    }

    @GetMapping("/food/{foodId}")
    public ResponseEntity<List<ReviewResponseDto>> getFoodReviews(
            @PathVariable UUID foodId) {

        return ResponseEntity.ok(
                reviewService.getFoodReviews(foodId));
    }

    private User getCurrentUser(Authentication authentication) {
        return userDao.findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }
}
