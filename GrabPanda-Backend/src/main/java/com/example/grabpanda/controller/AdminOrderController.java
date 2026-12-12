package com.example.grabpanda.controller;

import com.example.grabpanda.dto.OrderResponseDto;
import com.example.grabpanda.entity.OrderStatus;
import com.example.grabpanda.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin/orders")
@RequiredArgsConstructor
public class AdminOrderController {

    private final OrderService orderService;

    @GetMapping
    public ResponseEntity<List<OrderResponseDto>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PatchMapping("/{orderId}/status")
    public ResponseEntity<OrderResponseDto> updateOrderStatus(
            @PathVariable UUID orderId,
            @RequestParam String status) {

        OrderStatus orderStatus = OrderStatus.valueOf(status.toUpperCase());

        return ResponseEntity.ok(orderService.updateOrderStatus(orderId, orderStatus));
    }
}