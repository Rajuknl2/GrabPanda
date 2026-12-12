package com.example.grabpanda.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class CreateOrderRequestDto {

    private String deliveryAddress;
    private String paymentMethod;
    private List<OrderItemRequestDto> items;
}