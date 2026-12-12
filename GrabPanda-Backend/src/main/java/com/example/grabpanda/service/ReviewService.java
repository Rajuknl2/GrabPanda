
package com.example.grabpanda.service;

import com.example.grabpanda.dao.FoodDao;
import com.example.grabpanda.dao.RestaurantDao;
import com.example.grabpanda.dao.ReviewDao;
import com.example.grabpanda.dto.ReviewRequestDto;
import com.example.grabpanda.dto.ReviewResponseDto;
import com.example.grabpanda.entity.Food;
import com.example.grabpanda.entity.Restaurant;
import com.example.grabpanda.entity.Review;
import com.example.grabpanda.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewDao reviewDao;
    private final RestaurantDao restaurantDao;
    private final FoodDao foodDao;

    @Transactional
    public ReviewResponseDto createRestaurantReview(
            User user,
            UUID restaurantId,
            ReviewRequestDto request) {

        Restaurant restaurant = restaurantDao.findById(restaurantId)
                .orElseThrow(() ->
                        new RuntimeException("Restaurant not found"));

        Review review = new Review();
        review.setUser(user);
        review.setRestaurant(restaurant);
        review.setRating(request.getRating());
        review.setComment(request.getComment());

        return toResponseDto(reviewDao.save(review));
    }

    @Transactional
    public ReviewResponseDto createFoodReview(
            User user,
            UUID foodId,
            ReviewRequestDto request) {

        Food food = foodDao.findById(foodId)
                .orElseThrow(() ->
                        new RuntimeException("Food not found"));

        Review review = new Review();
        review.setUser(user);
        review.setFood(food);
        review.setRestaurant(food.getRestaurant());
        review.setRating(request.getRating());
        review.setComment(request.getComment());

        return toResponseDto(reviewDao.save(review));
    }

    @Transactional(readOnly = true)
    public List<ReviewResponseDto> getRestaurantReviews(UUID restaurantId) {
        if (!restaurantDao.existsById(restaurantId)) {
            throw new RuntimeException("Restaurant not found");
        }

        return reviewDao.findByRestaurantId(restaurantId)
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ReviewResponseDto> getFoodReviews(UUID foodId) {
        if (!foodDao.existsById(foodId)) {
            throw new RuntimeException("Food not found");
        }

        return reviewDao.findByFoodId(foodId)
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    private ReviewResponseDto toResponseDto(Review review) {
        User user = review.getUser();
        Restaurant restaurant = review.getRestaurant();
        Food food = review.getFood();

        return new ReviewResponseDto(
                review.getId(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt(),
                user != null ? user.getId() : null,
                user != null ? user.getUsername() : null,
                restaurant != null ? restaurant.getId() : null,
                restaurant != null ? restaurant.getRestaurantName() : null,
                food != null ? food.getId() : null,
                food != null ? food.getFoodName() : null
        );
    }
}
