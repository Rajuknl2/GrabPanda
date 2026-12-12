package com.example.grabpanda.dao;

import com.example.grabpanda.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface RestaurantDao extends JpaRepository<Restaurant, UUID> {

    List<Restaurant> findByOwnerId(UUID ownerId);

    List<Restaurant> findByRestaurantNameContainingIgnoreCase(
            String restaurantName
    );

    List<Restaurant> findByRatingGreaterThanEqual(
            java.math.BigDecimal rating
    );
}