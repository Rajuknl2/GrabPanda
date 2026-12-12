
package com.example.grabpanda.service;

import com.example.grabpanda.dao.FoodDao;
import com.example.grabpanda.dao.OrderDao;
import com.example.grabpanda.dao.RestaurantDao;
import com.example.grabpanda.dao.ReviewDao;
import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.dto.AdminDashboardResponseDto;
import com.example.grabpanda.entity.OrderStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AdminDashboardService {

    private final UserDao userDao;
    private final RestaurantDao restaurantDao;
    private final FoodDao foodDao;
    private final OrderDao orderDao;
    private final ReviewDao reviewDao;

    @Transactional(readOnly = true)
    public AdminDashboardResponseDto getDashboardSummary() {

        long totalUsers = userDao.count();
        long totalRestaurants = restaurantDao.count();
        long totalFoods = foodDao.count();
        long totalOrders = orderDao.count();
        long totalReviews = reviewDao.count();

        long pendingOrders =
                orderDao.findByOrderStatus(OrderStatus.PENDING).size();

        long deliveredOrders =
                orderDao.findByOrderStatus(OrderStatus.DELIVERED).size();

        return new AdminDashboardResponseDto(
                totalUsers,
                totalRestaurants,
                totalFoods,
                totalOrders,
                pendingOrders,
                deliveredOrders,
                totalReviews
        );
    }
}
