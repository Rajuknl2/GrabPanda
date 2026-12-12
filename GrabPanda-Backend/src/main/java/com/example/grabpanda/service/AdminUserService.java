
package com.example.grabpanda.service;

import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.AdminUserResponseDto;
import com.example.grabpanda.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminUserService {

    private final UserDao userDao;

    @Transactional(readOnly = true)
    public List<AdminUserResponseDto> getAllUsers() {
        return userDao.findAll()
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    @Transactional
    public AdminUserResponseDto updateUserEnabled(
            UUID userId, boolean enabled) {

        User user = userDao.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        user.setEnabled(enabled);

        User savedUser = userDao.save(user);
        return toResponseDto(savedUser);
    }

    private AdminUserResponseDto toResponseDto(User user) {
        var roles = user.getRoles()
                .stream()
                .map(role -> role.getRoleName())
                .collect(Collectors.toSet());

        return new AdminUserResponseDto(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getPhoneNumber(),
                user.isEnabled(),
                roles
        );
    }
}
