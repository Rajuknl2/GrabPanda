package com.example.grabpanda.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RestaurantRegisterRequestDto {

    private String username;
    private String email;
    private String password;
    private String phoneNumber;

    private String restaurantName;
    private String restaurantAddress;
}