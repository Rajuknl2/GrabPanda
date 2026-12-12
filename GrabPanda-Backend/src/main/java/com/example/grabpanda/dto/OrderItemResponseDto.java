package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class OrderItemResponseDto {

    private UUID id;
    private UUID foodId;
    private String foodName;
    private BigDecimal price;
    private Integer quantity;
    private BigDecimal subtotal;
}