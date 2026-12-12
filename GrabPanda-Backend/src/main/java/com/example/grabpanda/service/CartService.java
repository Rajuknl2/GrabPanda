package com.example.grabpanda.service;

import com.example.grabpanda.dao.CartDao;
import com.example.grabpanda.dao.CartItemDao;
import com.example.grabpanda.dao.FoodDao;
import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.AddCartItemRequestDto;
import com.example.grabpanda.dto.CartItemResponseDto;
import com.example.grabpanda.dto.CartResponseDto;
import com.example.grabpanda.entity.Cart;
import com.example.grabpanda.entity.CartItem;
import com.example.grabpanda.entity.Food;
import com.example.grabpanda.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartDao cartDao;
    private final CartItemDao cartItemDao;
    private final FoodDao foodDao;
    private final UserDao userDao;

    public CartResponseDto addItem(
            UUID userId,
            AddCartItemRequestDto request
    ) {

        User user = userDao.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        Food food = foodDao.findById(request.getFoodId())
                .orElseThrow(() ->
                        new RuntimeException("Food not found")
                );

        if (!food.isAvailable()) {
            throw new RuntimeException("Food is not available");
        }

        Cart cart = cartDao.findByUserId(userId)
                .orElseGet(() -> {

                    Cart newCart = new Cart();
                    newCart.setUser(user);

                    return cartDao.save(newCart);
                });

        CartItem cartItem = cart.getItems()
                .stream()
                .filter(item ->
                        item.getFood()
                                .getId()
                                .equals(food.getId())
                )
                .findFirst()
                .orElse(null);

        if (cartItem != null) {

            cartItem.setQuantity(
                    cartItem.getQuantity()
                            + request.getQuantity()
            );

        } else {

            cartItem = new CartItem();

            cartItem.setCart(cart);
            cartItem.setFood(food);
            cartItem.setPrice(food.getPrice());
            cartItem.setQuantity(request.getQuantity());

            cart.getItems().add(cartItem);
        }

        cartDao.save(cart);

        return toResponse(cart);
    }

    public CartResponseDto getCart(UUID userId) {

        Cart cart = cartDao.findByUserId(userId)
                .orElseThrow(() ->
                        new RuntimeException("Cart is empty")
                );

        return toResponse(cart);
    }

    private CartResponseDto toResponse(Cart cart) {

        List<CartItemResponseDto> items =
                cart.getItems()
                        .stream()
                        .map(item -> {

                            BigDecimal subtotal =
                                    item.getPrice()
                                            .multiply(
                                                    BigDecimal.valueOf(
                                                            item.getQuantity()
                                                    )
                                            );

                            return new CartItemResponseDto(
                                    item.getId(),
                                    item.getFood().getId(),
                                    item.getFood().getFoodName(),
                                    item.getFood().getImageUrl(),
                                    item.getPrice(),
                                    item.getQuantity(),
                                    subtotal
                            );
                        })
                        .toList();

        BigDecimal total = items.stream()
                .map(CartItemResponseDto::getSubtotal)
                .reduce(
                        BigDecimal.ZERO,
                        BigDecimal::add
                );

        return new CartResponseDto(
                cart.getId(),
                items,
                total
        );
    }
}