package com.example.grabpanda.service;

import com.example.grabpanda.dao.DeliveryDao;
import com.example.grabpanda.dao.OrderDao;
import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.RiderDeliveryResponseDto;
import com.example.grabpanda.entity.Delivery;
import com.example.grabpanda.entity.Order;
import com.example.grabpanda.entity.OrderStatus;
import com.example.grabpanda.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RiderDeliveryService {

    private final DeliveryDao deliveryDao;
    private final OrderDao orderDao;
    private final UserDao userDao;


    // =========================================================
    // GET AVAILABLE ORDERS
    // =========================================================

    public List<RiderDeliveryResponseDto> getAvailableDeliveries() {

        return orderDao
                .findByOrderStatus(
                        OrderStatus.READY_FOR_PICKUP
                )
                .stream()
                .filter(order ->
                        deliveryDao
                                .findByOrderId(order.getId())
                                .isEmpty()
                )
                .map(this::toResponseDto)
                .toList();
    }


    // =========================================================
    // ACCEPT DELIVERY
    // =========================================================

    @Transactional
    public RiderDeliveryResponseDto acceptDelivery(
            User rider,
            UUID orderId
    ) {

        Order order = orderDao
                .findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Order not found"
                        )
                );

        if (order.getOrderStatus()
                != OrderStatus.READY_FOR_PICKUP) {

            throw new RuntimeException(
                    "Order is not ready for pickup"
            );
        }

        if (deliveryDao.findByOrderId(orderId).isPresent()) {

            throw new RuntimeException(
                    "This order has already been assigned"
            );
        }

        Delivery delivery = new Delivery();

        delivery.setOrder(order);
        delivery.setRider(rider);
        delivery.setOrderStatus(
                OrderStatus.READY_FOR_PICKUP
        );

        Delivery savedDelivery =
                deliveryDao.save(delivery);

        return toResponseDto(savedDelivery);
    }


    // =========================================================
    // GET MY DELIVERIES
    // =========================================================

    public List<RiderDeliveryResponseDto> getMyDeliveries(
            User rider
    ) {

        return deliveryDao
                .findByRiderId(rider.getId())
                .stream()
                .map(this::toResponseDto)
                .toList();
    }


    // =========================================================
    // UPDATE DELIVERY STATUS
    // =========================================================

    @Transactional
    public RiderDeliveryResponseDto updateDeliveryStatus(
            User rider,
            UUID deliveryId,
            OrderStatus newStatus
    ) {

        Delivery delivery = deliveryDao
                .findById(deliveryId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Delivery not found"
                        )
                );

        if (!delivery.getRider()
                .getId()
                .equals(rider.getId())) {

            throw new RuntimeException(
                    "This delivery does not belong to you"
            );
        }

        validateStatusChange(
                delivery.getOrderStatus(),
                newStatus
        );

        delivery.setOrderStatus(newStatus);

        delivery.getOrder()
                .setOrderStatus(newStatus);

        if (newStatus == OrderStatus.PICKED_UP) {
            delivery.setPickupTime(
                    LocalDateTime.now()
            );
        }

        if (newStatus == OrderStatus.DELIVERED) {
            delivery.setDeliveryTime(
                    LocalDateTime.now()
            );
        }

        Delivery savedDelivery =
                deliveryDao.save(delivery);

        return toResponseDto(savedDelivery);
    }


    // =========================================================
    // STATUS VALIDATION
    // =========================================================

    private void validateStatusChange(
            OrderStatus currentStatus,
            OrderStatus newStatus
    ) {

        boolean valid = switch (currentStatus) {

            case READY_FOR_PICKUP ->
                    newStatus == OrderStatus.PICKED_UP;

            case PICKED_UP ->
                    newStatus == OrderStatus.ON_THE_WAY;

            case ON_THE_WAY ->
                    newStatus == OrderStatus.DELIVERED;

            default -> false;
        };

        if (!valid) {

            throw new RuntimeException(
                    "Invalid delivery status change: "
                            + currentStatus
                            + " -> "
                            + newStatus
            );
        }
    }


    // =========================================================
    // DTO CONVERSION
    // =========================================================

    private RiderDeliveryResponseDto toResponseDto(
            Delivery delivery
    ) {

        Order order = delivery.getOrder();

        return new RiderDeliveryResponseDto(
                delivery.getId(),
                order.getId(),
                delivery.getOrderStatus(),
                order.getDeliveryAddress(),
                order.getTotalAmount(),
                delivery.getPickupTime(),
                delivery.getDeliveryTime(),
                delivery.getCurrentLatitude(),
                delivery.getCurrentLongitude()
        );
    }


    private RiderDeliveryResponseDto toResponseDto(
            Order order
    ) {

        return new RiderDeliveryResponseDto(
                null,
                order.getId(),
                order.getOrderStatus(),
                order.getDeliveryAddress(),
                order.getTotalAmount(),
                null,
                null,
                null,
                null
        );
    }
}