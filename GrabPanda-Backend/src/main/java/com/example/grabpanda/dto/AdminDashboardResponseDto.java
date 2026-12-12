
package com.example.grabpanda.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AdminDashboardResponseDto {

    private long totalUsers;
    private long totalRestaurants;
    private long totalFoods;
    private long totalOrders;
    private long pendingOrders;
    private long deliveredOrders;
    private long totalReviews;
}
