
package com.example.grabpanda.controller;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.FavoriteResponseDto;
import com.example.grabpanda.entity.User;
import com.example.grabpanda.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/customer/favorites")
@RequiredArgsConstructor
public class CustomerFavoriteController {

    private final FavoriteService favoriteService;
    private final UserDao userDao;

    @PostMapping("/{restaurantId}")
    public ResponseEntity<FavoriteResponseDto> addFavorite(
            @PathVariable UUID restaurantId,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        FavoriteResponseDto response =
                favoriteService.addFavorite(user, restaurantId);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<FavoriteResponseDto>> getMyFavorites(
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        return ResponseEntity.ok(
                favoriteService.getMyFavorites(user));
    }

    @DeleteMapping("/{restaurantId}")
    public ResponseEntity<Void> removeFavorite(
            @PathVariable UUID restaurantId,
            Authentication authentication) {

        User user = getCurrentUser(authentication);

        favoriteService.removeFavorite(user, restaurantId);

        return ResponseEntity.noContent().build();
    }

    private User getCurrentUser(Authentication authentication) {
        return userDao.findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }
}