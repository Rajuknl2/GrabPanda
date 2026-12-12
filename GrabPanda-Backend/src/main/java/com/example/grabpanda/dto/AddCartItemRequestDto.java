package com.example.grabpanda.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class AddCartItemRequestDto {

    private UUID foodId;

    private Integer quantity;
}