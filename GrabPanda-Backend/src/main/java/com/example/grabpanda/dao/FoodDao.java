package com.example.grabpanda.dao;

import com.example.grabpanda.entity.Food;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface FoodDao extends JpaRepository<Food, UUID> {

    List<Food> findByRestaurantId(UUID restaurantId);

    List<Food> findByCategoryId(UUID categoryId);

    List<Food> findByRestaurantIdAndAvailableTrue(UUID restaurantId);

    List<Food> findByFoodNameContainingIgnoreCase(String foodName);

    List<Food> findByFoodNameContainingIgnoreCaseAndAvailableTrue(
            String foodName
    );
}