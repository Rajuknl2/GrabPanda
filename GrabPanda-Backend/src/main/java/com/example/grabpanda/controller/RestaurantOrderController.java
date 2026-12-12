package com.example.grabpanda.controller;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.OrderResponseDto;
import com.example.grabpanda.dto.UpdateOrderStatusRequestDto;
import com.example.grabpanda.entity.User;
import com.example.grabpanda.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/restaurant/orders")
@RequiredArgsConstructor
public class RestaurantOrderController {

    private final OrderService orderService;
    private final UserDao userDao;

    @GetMapping
    public ResponseEntity<List<OrderResponseDto>> getMyOrders(
            Authentication authentication
    ) {

        User owner = getCurrentUser(authentication);

        return ResponseEntity.ok(
                orderService.getRestaurantOrders(owner)
        );
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<OrderResponseDto> updateOrderStatus(
            @PathVariable UUID orderId,
            @RequestBody UpdateOrderStatusRequestDto request,
            Authentication authentication
    ) {

        User owner = getCurrentUser(authentication);

        OrderResponseDto response =
                orderService.updateRestaurantOrderStatus(
                        owner,
                        orderId,
                        request.getStatus()
                );

        return ResponseEntity.ok(response);
    }

    private User getCurrentUser(
            Authentication authentication
    ) {

        return userDao
                .findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );
    }
}