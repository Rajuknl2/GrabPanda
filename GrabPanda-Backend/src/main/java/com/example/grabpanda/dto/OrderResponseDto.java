package com.example.grabpanda.dto;

import com.example.grabpanda.entity.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class OrderResponseDto {

    private UUID orderId;
    private LocalDateTime orderDate;
    private OrderStatus orderStatus;

    private BigDecimal totalAmount;
    private BigDecimal deliveryFee;

    private String deliveryAddress;

    private List<OrderItemResponseDto> items;
}