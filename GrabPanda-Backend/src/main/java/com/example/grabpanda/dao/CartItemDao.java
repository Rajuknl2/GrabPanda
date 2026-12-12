package com.example.grabpanda.dao;

import com.example.grabpanda.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface CartItemDao extends JpaRepository<CartItem, UUID> {
}