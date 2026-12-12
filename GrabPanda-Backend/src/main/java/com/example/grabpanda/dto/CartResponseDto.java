package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class CartResponseDto {

    private UUID cartId;

    private List<CartItemResponseDto> items;

    private BigDecimal totalAmount;
}