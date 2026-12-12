
package com.example.grabpanda.service;

import com.example.grabpanda.dao.FavoriteDao;
import com.example.grabpanda.dao.RestaurantDao;
import com.example.grabpanda.dto.FavoriteResponseDto;
import com.example.grabpanda.entity.Favorite;
import com.example.grabpanda.entity.Restaurant;
import com.example.grabpanda.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FavoriteService {

    private final FavoriteDao favoriteDao;
    private final RestaurantDao restaurantDao;

    @Transactional
    public FavoriteResponseDto addFavorite(User user, UUID restaurantId) {

        Restaurant restaurant = restaurantDao.findById(restaurantId)
                .orElseThrow(() ->
                        new RuntimeException("Restaurant not found"));

        if (favoriteDao.existsByUserIdAndRestaurantId(
                user.getId(), restaurantId)) {
            throw new RuntimeException("Restaurant is already in favorites");
        }

        Favorite favorite = new Favorite();
        favorite.setUser(user);
        favorite.setRestaurant(restaurant);

        Favorite saved = favoriteDao.save(favorite);

        return toResponseDto(saved);
    }

    @Transactional(readOnly = true)
    public List<FavoriteResponseDto> getMyFavorites(User user) {
        return favoriteDao.findByUserId(user.getId())
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    @Transactional
    public void removeFavorite(User user, UUID restaurantId) {

        Favorite favorite = favoriteDao
                .findByUserIdAndRestaurantId(user.getId(), restaurantId)
                .orElseThrow(() ->
                        new RuntimeException("Favorite not found"));

        favoriteDao.delete(favorite);
    }

    private FavoriteResponseDto toResponseDto(Favorite favorite) {
        Restaurant restaurant = favorite.getRestaurant();

        return new FavoriteResponseDto(
                favorite.getId(),
                restaurant.getId(),
                restaurant.getRestaurantName(),
                restaurant.getDescription(),
                restaurant.getImageUrl(),
                restaurant.getAddress(),
                restaurant.getRating(),
                restaurant.getDeliveryFee()
        );
    }
}