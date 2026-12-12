package com.example.grabpanda.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/customer")
public class TestController {

    @GetMapping("/test")
    public String test(Authentication authentication) {

        return "Hello "
                + authentication.getName()
                + "! JWT authentication is working.";
    }
}