package com.example.grabpanda.service;

import com.example.grabpanda.dao.CartDao;
import com.example.grabpanda.dao.FoodDao;
import com.example.grabpanda.dao.OrderDao;
import com.example.grabpanda.dao.RestaurantDao;
import com.example.grabpanda.dto.CreateOrderRequestDto;
import com.example.grabpanda.dto.OrderItemResponseDto;
import com.example.grabpanda.dto.OrderResponseDto;
import com.example.grabpanda.entity.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderDao orderDao;
    private final CartDao cartDao;
    private final FoodDao foodDao;
    private final RestaurantDao restaurantDao;

    public List<OrderResponseDto> getAllOrders() {
        return orderDao.findAllByOrderByOrderDateDesc()
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    public OrderResponseDto updateOrderStatus(UUID orderId, OrderStatus newStatus) {
        Order order = orderDao.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + orderId));

        order.setOrderStatus(newStatus);
        Order updatedOrder = orderDao.save(order);

        return toResponseDto(updatedOrder);
    }


    // =========================================================
    // CUSTOMER - CREATE ORDER
    // =========================================================

    @Transactional
    public OrderResponseDto createOrder(
            User user,
            CreateOrderRequestDto request
    ) {
        var requestItems = request.getItems();
        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal foodTotal = BigDecimal.ZERO;
        Restaurant restaurant = null;

        if (requestItems != null && !requestItems.isEmpty()) {
            for (var itemReq : requestItems) {
                UUID foodId;
                Object rawFoodId = itemReq.getFoodId();
                if (rawFoodId instanceof UUID) {
                    foodId = (UUID) rawFoodId;
                } else {
                    foodId = UUID.fromString(rawFoodId.toString());
                }

                Food food = foodDao.findById(foodId)
                        .orElseThrow(() -> new RuntimeException("Food not found: " + itemReq.getFoodId()));

                // Ensure all items in cart belong to the same restaurant
                if (restaurant == null) {
                    restaurant = food.getRestaurant();
                } else if (!restaurant.getId().equals(food.getRestaurant().getId())) {
                    throw new RuntimeException("You can only order from one restaurant at a time!");
                }

                BigDecimal subtotal = food.getPrice()
                        .multiply(BigDecimal.valueOf(itemReq.getQuantity()));

                foodTotal = foodTotal.add(subtotal);

                OrderItem orderItem = new OrderItem();
                orderItem.setFood(food);
                orderItem.setPrice(food.getPrice());
                orderItem.setQuantity(itemReq.getQuantity());

                orderItems.add(orderItem);
            }
        } else {
            throw new RuntimeException("Cart is empty");
        }

        Order order = new Order();
        order.setUser(user);
        order.setOrderStatus(OrderStatus.PENDING);
        order.setDeliveryAddress(request.getDeliveryAddress());

        BigDecimal deliveryFee = BigDecimal.ZERO;
        if (restaurant != null && restaurant.getDeliveryFee() != null) {
            deliveryFee = restaurant.getDeliveryFee();
        }

        BigDecimal totalAmount = foodTotal.add(deliveryFee);

        order.setDeliveryFee(deliveryFee);
        order.setTotalAmount(totalAmount);

        Order savedOrder = orderDao.save(order);

        for (OrderItem orderItem : orderItems) {
            orderItem.setOrder(savedOrder);
        }

        savedOrder.setOrderItems(orderItems);
        Order finalSavedOrder = orderDao.save(savedOrder);

        return toResponseDto(finalSavedOrder);
    }

    // --- NEW: Methods for Rider Support ---

    public List<OrderResponseDto> getOrdersByStatus(OrderStatus status) {
        return orderDao.findByOrderStatus(status)
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    public OrderResponseDto updateRiderOrderStatus(User rider, UUID orderId, OrderStatus newStatus) {
        Order order = orderDao.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (newStatus != OrderStatus.OUT_FOR_DELIVERY && newStatus != OrderStatus.DELIVERED) {
            throw new RuntimeException("Invalid status update for rider");
        }

        order.setOrderStatus(newStatus);
        Order updatedOrder = orderDao.save(order);
        return toResponseDto(updatedOrder);
    }
    // =========================================================
    // CUSTOMER - GET MY ORDERS
    // =========================================================

    public List<OrderResponseDto> getMyOrders(User user) {

        return orderDao
                .findByUserIdOrderByOrderDateDesc(
                        user.getId()
                )
                .stream()
                .map(this::toResponseDto)
                .toList();
    }



    // =========================================================
    // CUSTOMER - GET ONE ORDER
    // =========================================================

    public OrderResponseDto getMyOrder(
            User user,
            UUID orderId
    ) {

        Order order = orderDao
                .findByIdAndUserId(
                        orderId,
                        user.getId()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "Order not found"
                        )
                );

        return toResponseDto(order);
    }


    // =========================================================
    // RESTAURANT - GET MY ORDERS
    // =========================================================

    public List<OrderResponseDto> getRestaurantOrders(
            User owner
    ) {

        Restaurant restaurant = restaurantDao
                .findByOwnerId(owner.getId())
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RuntimeException(
                                "Restaurant not found for this owner"
                        )
                );

        return orderDao
                .findByRestaurantId(
                        restaurant.getId()
                )
                .stream()
                .map(this::toResponseDto)
                .toList();
    }


    // =========================================================
    // RESTAURANT - UPDATE ORDER STATUS
    // =========================================================

    public OrderResponseDto updateRestaurantOrderStatus(
            User owner,
            UUID orderId,
            OrderStatus newStatus
    ) {

        // Find restaurant owned by current user
        Restaurant restaurant = restaurantDao
                .findByOwnerId(owner.getId())
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new RuntimeException(
                                "Restaurant not found for this owner"
                        )
                );


        // Find order
        Order order = orderDao
                .findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Order not found"
                        )
                );


        // Check whether this order belongs
        // to the owner's restaurant
        boolean belongsToRestaurant = order
                .getOrderItems()
                .stream()
                .anyMatch(item ->
                        item.getFood()
                                .getRestaurant()
                                .getId()
                                .equals(
                                        restaurant.getId()
                                )
                );


        if (!belongsToRestaurant) {

            throw new RuntimeException(
                    "This order does not belong to your restaurant"
            );
        }


        // Validate status transition
        validateRestaurantStatusChange(
                order.getOrderStatus(),
                newStatus
        );


        // Update status
        order.setOrderStatus(newStatus);


        // Save
        Order updatedOrder =
                orderDao.save(order);


        return toResponseDto(updatedOrder);
    }


    // =========================================================
    // RESTAURANT - STATUS VALIDATION
    // =========================================================

    private void validateRestaurantStatusChange(
            OrderStatus currentStatus,
            OrderStatus newStatus
    ) {

        boolean valid = switch (currentStatus) {

            case PENDING ->
                    newStatus == OrderStatus.CONFIRMED;

            case CONFIRMED ->
                    newStatus == OrderStatus.PREPARING;

            case PREPARING ->
                    newStatus == OrderStatus.READY_FOR_PICKUP;

            default -> false;
        };


        if (!valid) {

            throw new RuntimeException(
                    "Invalid order status change: "
                            + currentStatus
                            + " -> "
                            + newStatus
            );
        }
    }


    // =========================================================
    // CONVERT ORDER → DTO
    // =========================================================

    private OrderResponseDto toResponseDto(
            Order order
    ) {

        List<OrderItemResponseDto> items =
                order.getOrderItems()
                        .stream()
                        .map(item -> {

                            BigDecimal subtotal =
                                    item.getPrice()
                                            .multiply(
                                                    BigDecimal.valueOf(
                                                            item.getQuantity()
                                                    )
                                            );

                            return new OrderItemResponseDto(
                                    item.getId(),
                                    item.getFood().getId(),
                                    item.getFood().getFoodName(),
                                    item.getPrice(),
                                    item.getQuantity(),
                                    subtotal
                            );
                        })
                        .toList();


        return new OrderResponseDto(
                order.getId(),
                order.getOrderDate(),
                order.getOrderStatus(),
                order.getTotalAmount(),
                order.getDeliveryFee(),
                order.getDeliveryAddress(),
                items
        );


    }


}