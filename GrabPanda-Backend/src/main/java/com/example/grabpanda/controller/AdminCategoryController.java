package com.example.grabpanda.controller;

import com.example.grabpanda.dto.CategoryRequestDto;
import com.example.grabpanda.entity.Category;
import com.example.grabpanda.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/categories")
@RequiredArgsConstructor
public class AdminCategoryController {

    private final CategoryService categoryService;

    @PostMapping
    public ResponseEntity<Category> createCategory(
            @RequestBody CategoryRequestDto request
    ) {

        Category category =
                categoryService.createCategory(
                        request.getCategoryName()
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(category);
    }
}