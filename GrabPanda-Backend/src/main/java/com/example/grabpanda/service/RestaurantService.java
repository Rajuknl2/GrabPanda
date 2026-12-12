package com.example.grabpanda.service;

import com.example.grabpanda.dao.RestaurantDao;
import com.example.grabpanda.dto.RestaurantRequestDto;
import com.example.grabpanda.dto.RestaurantResponseDto;
import com.example.grabpanda.entity.Restaurant;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RestaurantService {

    private final RestaurantDao restaurantDao;

    public List<RestaurantResponseDto> getAllRestaurants() {

        return restaurantDao.findAll()
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    public RestaurantResponseDto getRestaurantById(UUID id) {

        Restaurant restaurant = restaurantDao.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Restaurant not found"
                        )
                );

        return toResponseDto(restaurant);
    }

    public List<RestaurantResponseDto> searchRestaurants(
            String name
    ) {

        return restaurantDao
                .findByRestaurantNameContainingIgnoreCase(name)
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    private RestaurantResponseDto toResponseDto(
            Restaurant restaurant
    ) {

        return new RestaurantResponseDto(
                restaurant.getId(),
                restaurant.getRestaurantName(),
                restaurant.getDescription(),
                restaurant.getImageUrl(),
                restaurant.getAddress(),
                restaurant.getPhoneNumber(),
                restaurant.getRating(),
                restaurant.getDeliveryFee(),
                restaurant.getOpeningTime(),
                restaurant.getClosingTime()
        );
    }

    public RestaurantResponseDto createRestaurant(
            RestaurantRequestDto request
    ) {

        Restaurant restaurant = new Restaurant();

        restaurant.setRestaurantName(request.getRestaurantName());
        restaurant.setDescription(request.getDescription());
        restaurant.setImageUrl(request.getImageUrl());
        restaurant.setAddress(request.getAddress());
        restaurant.setPhoneNumber(request.getPhoneNumber());
        restaurant.setRating(request.getRating());
        restaurant.setDeliveryFee(request.getDeliveryFee());
        restaurant.setOpeningTime(request.getOpeningTime());
        restaurant.setClosingTime(request.getClosingTime());

        Restaurant savedRestaurant =
                restaurantDao.save(restaurant);

        return toResponseDto(savedRestaurant);
    }
}