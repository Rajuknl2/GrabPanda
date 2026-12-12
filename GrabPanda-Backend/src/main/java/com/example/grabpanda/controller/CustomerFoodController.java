package com.example.grabpanda.controller;

import com.example.grabpanda.dto.FoodResponseDto;
import com.example.grabpanda.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
@RestController
@RequestMapping("/api/customer")
@RequiredArgsConstructor
public class CustomerFoodController {

    private final FoodService foodService;

    // --- ADD THIS NEW ENDPOINT ---
    @GetMapping("/foods")
    public List<FoodResponseDto> getAllFoods() {
        return foodService.getAllFoods(); // Ensure your FoodService has this method (or getAllActiveFoods)
    }

    @GetMapping("/restaurants/{restaurantId}/foods")
    public List<FoodResponseDto> getFoodsByRestaurant(
            @PathVariable UUID restaurantId
    ) {
        return foodService.getFoodsByRestaurant(restaurantId);
    }

    @GetMapping("/foods/{id}")
    public FoodResponseDto getFoodById(
            @PathVariable UUID id
    ) {
        return foodService.getFoodById(id);
    }

    @GetMapping("/foods/search")
    public List<FoodResponseDto> searchFoods(
            @RequestParam String name
    ) {
        return foodService.searchFoods(name);
    }
}