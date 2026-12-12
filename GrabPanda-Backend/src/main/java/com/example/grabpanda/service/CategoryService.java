
package com.example.grabpanda.service;

import com.example.grabpanda.dao.CategoryDao;
import com.example.grabpanda.entity.Category;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryDao categoryDao;

    public Category createCategory(String categoryName) {

        if (categoryDao.existsByCategoryName(categoryName)) {
            throw new RuntimeException("Category already exists");
        }

        Category category = new Category();
        category.setCategoryName(categoryName);

        return categoryDao.save(category);
    }

    public List<Category> getAllCategories() {
        return categoryDao.findAll();
    }
}
