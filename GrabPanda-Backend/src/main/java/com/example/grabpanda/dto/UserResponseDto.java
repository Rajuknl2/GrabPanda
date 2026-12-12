package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.Set;
import java.util.UUID;

@Getter
@AllArgsConstructor
public class UserResponseDto {

    private UUID id;
    private String username;
    private String email;
    private String phoneNumber;
    private String profileImage;
    private boolean enabled;
    private Set<String> roles;
}