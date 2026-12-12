package com.example.grabpanda.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RiderRegisterRequestDto {

    private String username;
    private String email;
    private String password;
    private String phoneNumber;
}