
package com.example.grabpanda.controller;

import com.example.grabpanda.dto.AdminDashboardResponseDto;
import com.example.grabpanda.service.AdminDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
public class AdminDashboardController {

    private final AdminDashboardService adminDashboardService;

    @GetMapping
    public ResponseEntity<AdminDashboardResponseDto> getDashboard() {
        return ResponseEntity.ok(
                adminDashboardService.getDashboardSummary()
        );
    }
}
