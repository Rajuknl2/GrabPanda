package com.example.grabpanda.dao;

import com.example.grabpanda.entity.Delivery;
import com.example.grabpanda.entity.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DeliveryDao
        extends JpaRepository<Delivery, UUID> {

    Optional<Delivery> findByOrderId(UUID orderId);

    List<Delivery> findByRiderId(UUID riderId);

    List<Delivery> findByRiderIdAndOrderStatus(
            UUID riderId,
            OrderStatus orderStatus
    );
}