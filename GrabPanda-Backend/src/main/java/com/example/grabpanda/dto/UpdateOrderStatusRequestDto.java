package com.example.grabpanda.dto;

import com.example.grabpanda.entity.OrderStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateOrderStatusRequestDto {

    private OrderStatus status;
}