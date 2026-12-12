package com.example.grabpanda.service;

import com.example.grabpanda.dao.RestaurantDao;
import com.example.grabpanda.dao.RoleDao;
import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.*;
import com.example.grabpanda.entity.Restaurant;
import com.example.grabpanda.entity.Role;
import com.example.grabpanda.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserDao userDao;
    private final RoleDao roleDao;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RestaurantDao restaurantDao;

    // REGISTER CUSTOMER
    public UserResponseDto register(RegisterRequestDto request) {

        if (userDao.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        if (userDao.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        Role customerRole = roleDao.findByRoleName("ROLE_CUSTOMER")
                .orElseThrow(() ->
                        new RuntimeException("ROLE_CUSTOMER not found"));

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhoneNumber(request.getPhoneNumber());
        user.setEnabled(true); // <-- FIX: Explicitly enable customer account upon registration

        user.getRoles().add(customerRole);

        User savedUser = userDao.save(user);

        Set<String> roles = savedUser.getRoles()
                .stream()
                .map(Role::getRoleName)
                .collect(Collectors.toSet());

        return new UserResponseDto(
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getPhoneNumber(),
                savedUser.getProfileImage(),
                savedUser.isEnabled(),
                roles
        );
    }

    // LOGIN
    public LoginResponseDto login(LoginRequestDto request) {

        String identifier = request.getUsernameOrEmail();

        if (identifier == null || identifier.trim().isEmpty()) {
            throw new RuntimeException("Username or email cannot be blank");
        }

        User user = userDao
                .findByUsername(identifier)
                .orElseGet(() ->
                        userDao.findByEmail(identifier)
                                .orElseThrow(() ->
                                        new RuntimeException(
                                                "Invalid username/email or password"
                                        )
                                )
                );

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        )) {
            throw new RuntimeException(
                    "Invalid username/email or password"
            );
        }

        if (!user.isEnabled()) {
            throw new RuntimeException("User account is disabled");
        }

        String token = jwtService.generateToken(user);

        Set<String> roles = user.getRoles()
                .stream()
                .map(Role::getRoleName)
                .collect(Collectors.toSet());

        return new LoginResponseDto(
                user.getId(),
                user.getUsername(),
                roles,
                token
        );
    }

    @Transactional
    public UserResponseDto registerRestaurantOwner(
            RestaurantRegisterRequestDto request
    ) {

        if (userDao.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        if (userDao.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        Role restaurantRole = roleDao.findByRoleName("ROLE_RESTAURANT")
                .orElseThrow(() ->
                        new RuntimeException("ROLE_RESTAURANT not found")
                );

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhoneNumber(request.getPhoneNumber());
        user.setEnabled(true);

        user.getRoles().add(restaurantRole);

        User savedUser = userDao.save(user);

        Restaurant restaurant = new Restaurant();
        restaurant.setRestaurantName(request.getRestaurantName());
        restaurant.setAddress(request.getRestaurantAddress());
        restaurant.setOwner(savedUser);

        restaurantDao.save(restaurant);

        Set<String> roles = savedUser.getRoles()
                .stream()
                .map(Role::getRoleName)
                .collect(Collectors.toSet());

        return new UserResponseDto(
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getPhoneNumber(),
                savedUser.getProfileImage(),
                savedUser.isEnabled(),
                roles
        );
    }

    @Transactional
    public UserResponseDto registerRider(
            RiderRegisterRequestDto request
    ) {

        if (userDao.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        if (userDao.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        Role riderRole = roleDao.findByRoleName("ROLE_RIDER")
                .orElseThrow(() ->
                        new RuntimeException("ROLE_RIDER not found")
                );

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhoneNumber(request.getPhoneNumber());
        user.setEnabled(true);

        user.getRoles().add(riderRole);

        User savedUser = userDao.save(user);

        Set<String> roles = savedUser.getRoles()
                .stream()
                .map(Role::getRoleName)
                .collect(Collectors.toSet());

        return new UserResponseDto(
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getPhoneNumber(),
                savedUser.getProfileImage(),
                savedUser.isEnabled(),
                roles
        );
    }
}