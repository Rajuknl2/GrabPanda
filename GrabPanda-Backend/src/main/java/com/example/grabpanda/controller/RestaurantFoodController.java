package com.example.grabpanda.controller;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.FoodRequestDto;
import com.example.grabpanda.dto.FoodResponseDto;
import com.example.grabpanda.entity.User;
import com.example.grabpanda.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/restaurant/foods")
@RequiredArgsConstructor
public class RestaurantFoodController {

    private final FoodService foodService;
    private final UserDao userDao;

    @PostMapping
    public ResponseEntity<FoodResponseDto> createFood(
            @RequestBody FoodRequestDto request,
            Authentication authentication
    ) {

        User owner = getCurrentUser(authentication);

        FoodResponseDto response =
                foodService.createRestaurantFood(
                        owner,
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<FoodResponseDto>> getMyFoods(
            Authentication authentication
    ) {

        User owner = getCurrentUser(authentication);

        return ResponseEntity.ok(
                foodService.getRestaurantFoods(owner)
        );
    }

    @PutMapping("/{foodId}")
    public ResponseEntity<FoodResponseDto> updateFood(
            @PathVariable UUID foodId,
            @RequestBody FoodRequestDto request,
            Authentication authentication
    ) {

        User owner = getCurrentUser(authentication);

        return ResponseEntity.ok(
                foodService.updateRestaurantFood(
                        owner,
                        foodId,
                        request
                )
        );
    }

    @DeleteMapping("/{foodId}")
    public ResponseEntity<Void> deleteFood(
            @PathVariable UUID foodId,
            Authentication authentication
    ) {

        User owner = getCurrentUser(authentication);

        foodService.deleteRestaurantFood(
                owner,
                foodId
        );

        return ResponseEntity.noContent().build();
    }

    private User getCurrentUser(
            Authentication authentication
    ) {

        return userDao
                .findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );
    }
}