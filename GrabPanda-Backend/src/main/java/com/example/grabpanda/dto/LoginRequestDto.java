package com.example.grabpanda.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginRequestDto {
    @JsonProperty("username")
    private String usernameOrEmail;
    private String password;
}