package com.example.grabpanda.controller;

import com.example.grabpanda.dto.*;
import com.example.grabpanda.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<UserResponseDto> register(
            @RequestBody RegisterRequestDto request
    ) {

        UserResponseDto response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(
            @RequestBody LoginRequestDto request
    ) {

        LoginResponseDto response = authService.login(request);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register/restaurant")
    public ResponseEntity<UserResponseDto> registerRestaurantOwner(
            @RequestBody RestaurantRegisterRequestDto request
    ) {

        UserResponseDto response =
                authService.registerRestaurantOwner(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/register/rider")
    public ResponseEntity<UserResponseDto> registerRider(
            @RequestBody RiderRegisterRequestDto request
    ) {

        UserResponseDto response =
                authService.registerRider(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}