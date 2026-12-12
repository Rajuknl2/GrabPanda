package com.example.grabpanda.dao;

import com.example.grabpanda.entity.Order;
import com.example.grabpanda.entity.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface OrderDao extends JpaRepository<Order, UUID> {

    List<Order> findByUserIdOrderByOrderDateDesc(UUID userId);

    List<Order> findByOrderStatus(OrderStatus orderStatus);

    Optional<Order> findByIdAndUserId(UUID orderId, UUID userId);

    @Query("""
        SELECT DISTINCT o
        FROM Order o
        JOIN o.orderItems oi
        JOIN oi.food f
        WHERE f.restaurant.id = :restaurantId
        ORDER BY o.orderDate DESC
    """)
    List<Order> findByRestaurantId(
            @Param("restaurantId") UUID restaurantId
    );

    List<Order> findAllByOrderByOrderDateDesc();
}