package com.example.grabpanda.controller;

import com.example.grabpanda.dto.RestaurantResponseDto;
import com.example.grabpanda.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/customer/restaurants")
@RequiredArgsConstructor
public class CustomerRestaurantController {

    private final RestaurantService restaurantService;

    @GetMapping
    public List<RestaurantResponseDto> getAllRestaurants() {

        return restaurantService.getAllRestaurants();
    }

    @GetMapping("/{id}")
    public RestaurantResponseDto getRestaurantById(
            @PathVariable UUID id
    ) {

        return restaurantService.getRestaurantById(id);
    }

    @GetMapping("/search")
    public List<RestaurantResponseDto> searchRestaurants(
            @RequestParam String name
    ) {

        return restaurantService.searchRestaurants(name);
    }
}