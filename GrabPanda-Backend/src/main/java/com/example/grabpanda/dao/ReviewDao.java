package com.example.grabpanda.dao;

import com.example.grabpanda.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ReviewDao extends JpaRepository<Review, UUID> {

    List<Review> findByRestaurantId(UUID restaurantId);

    List<Review> findByFoodId(UUID foodId);

    List<Review> findByUserId(UUID userId);
}