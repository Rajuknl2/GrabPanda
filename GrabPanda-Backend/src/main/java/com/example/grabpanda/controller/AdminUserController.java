
package com.example.grabpanda.controller;

import com.example.grabpanda.dto.AdminUserResponseDto;
import com.example.grabpanda.service.AdminUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private final AdminUserService adminUserService;

    @GetMapping
    public ResponseEntity<List<AdminUserResponseDto>> getAllUsers() {
        return ResponseEntity.ok(adminUserService.getAllUsers());
    }

    @PatchMapping("/{userId}/enabled")
    public ResponseEntity<AdminUserResponseDto> updateUserEnabled(
            @PathVariable UUID userId,
            @RequestParam boolean enabled) {

        return ResponseEntity.ok(
                adminUserService.updateUserEnabled(userId, enabled));
    }

}
