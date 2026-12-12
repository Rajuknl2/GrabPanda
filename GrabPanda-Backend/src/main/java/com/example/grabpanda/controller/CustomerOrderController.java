package com.example.grabpanda.controller;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.CreateOrderRequestDto;
import com.example.grabpanda.dto.OrderResponseDto;
import com.example.grabpanda.entity.User;
import com.example.grabpanda.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/customer/orders")
@RequiredArgsConstructor
public class CustomerOrderController {

    private final OrderService orderService;
    private final UserDao userDao;

    @PostMapping
    public ResponseEntity<OrderResponseDto> createOrder(
            @RequestBody CreateOrderRequestDto request,
            Authentication authentication
    ) {

        User user = userDao
                .findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        OrderResponseDto response =
                orderService.createOrder(user, request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<OrderResponseDto>> getMyOrders(
            Authentication authentication
    ) {

        User user = userDao
                .findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        return ResponseEntity.ok(
                orderService.getMyOrders(user)
        );
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponseDto> getMyOrder(
            @PathVariable UUID orderId,
            Authentication authentication
    ) {

        User user = userDao
                .findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        return ResponseEntity.ok(
                orderService.getMyOrder(user, orderId)
        );
    }
}