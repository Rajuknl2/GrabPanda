package com.example.grabpanda.controller;

import com.example.grabpanda.dto.FoodRequestDto;
import com.example.grabpanda.dto.FoodResponseDto;
import com.example.grabpanda.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/foods")
@RequiredArgsConstructor
public class AdminFoodController {

    private final FoodService foodService;

    @PostMapping
    public ResponseEntity<FoodResponseDto> createFood(
            @RequestBody FoodRequestDto request
    ) {

        FoodResponseDto response =
                foodService.createFood(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}