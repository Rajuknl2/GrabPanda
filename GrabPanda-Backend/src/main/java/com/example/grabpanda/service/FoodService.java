package com.example.grabpanda.service;

import com.example.grabpanda.dao.CategoryDao;
import com.example.grabpanda.dao.FoodDao;
import com.example.grabpanda.dao.RestaurantDao;
import com.example.grabpanda.dto.FoodRequestDto;
import com.example.grabpanda.dto.FoodResponseDto;
import com.example.grabpanda.entity.Category;
import com.example.grabpanda.entity.Food;
import com.example.grabpanda.entity.Restaurant;
import com.example.grabpanda.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FoodService {

    private final FoodDao foodDao;
    private final RestaurantDao restaurantDao;
    private final CategoryDao categoryDao;

    // =========================
    // Create Food
    // =========================

    public FoodResponseDto createFood(
            FoodRequestDto request
    ) {

        Restaurant restaurant = restaurantDao
                .findById(request.getRestaurantId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Restaurant not found"
                        )
                );

        Category category = categoryDao
                .findById(request.getCategoryId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Category not found"
                        )
                );

        Food food = new Food();

        food.setFoodName(request.getFoodName());
        food.setDescription(request.getDescription());
        food.setPrice(request.getPrice());
        food.setImageUrl(request.getImageUrl());
        food.setAvailable(request.isAvailable());
        food.setRestaurant(restaurant);
        food.setCategory(category);

        Food savedFood = foodDao.save(food);

        return toResponseDto(savedFood);
    }

    // =========================
    // Get all foods
    // =========================
    public List<FoodResponseDto> getAllFoods() {
        List<Food> foods = foodDao.findAll();

        return foods.stream()
                .map(this::toResponseDto)
                .collect(Collectors.toList());
    }

    // =========================
    // Get foods by restaurant
    // =========================

    public List<FoodResponseDto> getFoodsByRestaurant(
            UUID restaurantId
    ) {

        return foodDao
                .findByRestaurantIdAndAvailableTrue(restaurantId)
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    // =========================
    // Get food by ID
    // =========================

    public FoodResponseDto getFoodById(UUID id) {

        Food food = foodDao.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Food not found"
                        )
                );

        return toResponseDto(food);
    }

    // =========================
    // Search foods
    // =========================

    public List<FoodResponseDto> searchFoods(
            String name
    ) {

        return foodDao
                .findByFoodNameContainingIgnoreCaseAndAvailableTrue(name)
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    private FoodResponseDto toResponseDto(
            Food food
    ) {
        UUID categoryId = (food.getCategory() != null) ? food.getCategory().getId() : null;
        String categoryName = (food.getCategory() != null) ? food.getCategory().getCategoryName() : "Uncategorized";

        UUID restaurantId = (food.getRestaurant() != null) ? food.getRestaurant().getId() : null;
        String restaurantName = (food.getRestaurant() != null) ? food.getRestaurant().getRestaurantName() : "Unknown";

        return new FoodResponseDto(
                food.getId(),
                food.getFoodName(),
                food.getDescription(),
                food.getPrice(),
                food.getImageUrl(),
                food.isAvailable(),
                categoryId,
                categoryName,
                restaurantId,
                restaurantName
        );
    }

    public FoodResponseDto createRestaurantFood(
            User owner,
            FoodRequestDto request
    ) {

        Restaurant restaurant = restaurantDao
                .findByOwnerId(owner.getId())
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RuntimeException(
                                "Restaurant not found for this owner"
                        )
                );

        Category category = categoryDao
                .findById(request.getCategoryId())
                .orElseThrow(() ->
                        new RuntimeException("Category not found")
                );

        Food food = new Food();

        food.setFoodName(request.getFoodName());
        food.setDescription(request.getDescription());
        food.setPrice(request.getPrice());
        food.setImageUrl(request.getImageUrl());
        food.setAvailable(request.isAvailable());
        food.setCategory(category);
        food.setRestaurant(restaurant);

        Food savedFood = foodDao.save(food);

        return toResponseDto(savedFood);
    }

    public List<FoodResponseDto> getRestaurantFoods(
            User owner
    ) {

        Restaurant restaurant = restaurantDao
                .findByOwnerId(owner.getId())
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RuntimeException(
                                "Restaurant not found for this owner"
                        )
                );

        return foodDao
                .findByRestaurantId(restaurant.getId())
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    public FoodResponseDto updateRestaurantFood(
            User owner,
            UUID foodId,
            FoodRequestDto request
    ) {

        Restaurant restaurant = restaurantDao
                .findByOwnerId(owner.getId())
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RuntimeException(
                                "Restaurant not found for this owner"
                        )
                );

        Food food = foodDao
                .findById(foodId)
                .orElseThrow(() ->
                        new RuntimeException("Food not found")
                );

        // IMPORTANT: ownership check
        if (!food.getRestaurant()
                .getId()
                .equals(restaurant.getId())) {

            throw new RuntimeException(
                    "You cannot modify this food"
            );
        }

        Category category = categoryDao
                .findById(request.getCategoryId())
                .orElseThrow(() ->
                        new RuntimeException("Category not found")
                );

        food.setFoodName(request.getFoodName());
        food.setDescription(request.getDescription());
        food.setPrice(request.getPrice());
        food.setImageUrl(request.getImageUrl());
        food.setAvailable(request.isAvailable());
        food.setCategory(category);

        Food updatedFood = foodDao.save(food);

        return toResponseDto(updatedFood);
    }

    public void deleteRestaurantFood(
            User owner,
            UUID foodId
    ) {

        Restaurant restaurant = restaurantDao
                .findByOwnerId(owner.getId())
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RuntimeException(
                                "Restaurant not found for this owner"
                        )
                );

        Food food = foodDao
                .findById(foodId)
                .orElseThrow(() ->
                        new RuntimeException("Food not found")
                );

        if (!food.getRestaurant()
                .getId()
                .equals(restaurant.getId())) {

            throw new RuntimeException(
                    "You cannot delete this food"
            );
        }

        foodDao.delete(food);
    }
}