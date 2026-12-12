package com.example.grabpanda.controller;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.AddCartItemRequestDto;
import com.example.grabpanda.dto.CartResponseDto;
import com.example.grabpanda.entity.User;
import com.example.grabpanda.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customer/cart")
@RequiredArgsConstructor
public class CustomerCartController {

    private final CartService cartService;
    private final UserDao userDao;

    @PostMapping("/items")
    public ResponseEntity<CartResponseDto> addItem(
            @RequestBody AddCartItemRequestDto request,
            Authentication authentication
    ) {

        User user = userDao
                .findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        CartResponseDto response =
                cartService.addItem(
                        user.getId(),
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<CartResponseDto> getCart(
            Authentication authentication
    ) {

        User user = userDao
                .findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        return ResponseEntity.ok(
                cartService.getCart(user.getId())
        );
    }
}