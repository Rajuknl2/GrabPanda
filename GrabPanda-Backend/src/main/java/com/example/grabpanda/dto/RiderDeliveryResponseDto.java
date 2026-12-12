package com.example.grabpanda.dto;

import com.example.grabpanda.entity.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class RiderDeliveryResponseDto {

    private UUID deliveryId;

    private UUID orderId;

    private OrderStatus orderStatus;

    private String deliveryAddress;

    private BigDecimal totalAmount;

    private LocalDateTime pickupTime;

    private LocalDateTime deliveryTime;

    private BigDecimal currentLatitude;

    private BigDecimal currentLongitude;
}