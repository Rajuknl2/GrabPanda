package com.example.grabpanda.dao;

import com.example.grabpanda.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface CartDao extends JpaRepository<Cart, UUID> {

    Optional<Cart> findByUserId(UUID userId);
}