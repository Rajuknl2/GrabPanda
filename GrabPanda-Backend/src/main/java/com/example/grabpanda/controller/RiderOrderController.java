package com.example.grabpanda.controller;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.OrderResponseDto;
import com.example.grabpanda.dto.UpdateOrderStatusRequestDto;
import com.example.grabpanda.entity.OrderStatus;
import com.example.grabpanda.entity.User;
import com.example.grabpanda.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/rider/orders")
@RequiredArgsConstructor
public class RiderOrderController {

    private final OrderService orderService;
    private final UserDao userDao;

    @GetMapping("/available")
    public ResponseEntity<List<OrderResponseDto>> getAvailableOrders(Authentication authentication) {
        return ResponseEntity.ok(orderService.getOrdersByStatus(OrderStatus.READY_FOR_PICKUP));
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<OrderResponseDto> updateOrderStatus(
            @PathVariable UUID orderId,
            @RequestBody UpdateOrderStatusRequestDto request,
            Authentication authentication
    ) {
        User rider = userDao.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ResponseEntity.ok(
                orderService.updateRiderOrderStatus(rider, orderId, request.getStatus())
        );
    }
}