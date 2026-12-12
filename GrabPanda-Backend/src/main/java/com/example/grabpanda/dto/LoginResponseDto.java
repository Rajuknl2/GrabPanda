package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.Set;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class LoginResponseDto {

    private UUID userId;
    private String username;
    private Set<String> roles;
    private String accessToken;
}