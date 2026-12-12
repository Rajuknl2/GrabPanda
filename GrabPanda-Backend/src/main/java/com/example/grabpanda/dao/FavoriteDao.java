package com.example.grabpanda.dao;

import com.example.grabpanda.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface FavoriteDao extends JpaRepository<Favorite, UUID> {

    List<Favorite> findByUserId(UUID userId);

    Optional<Favorite> findByUserIdAndRestaurantId(
            UUID userId,
            UUID restaurantId
    );

    boolean existsByUserIdAndRestaurantId(
            UUID userId,
            UUID restaurantId
    );
}