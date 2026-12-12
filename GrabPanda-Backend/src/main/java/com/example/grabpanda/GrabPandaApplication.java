package com.example.grabpanda;

import com.example.grabpanda.dao.RestaurantDao;
import com.example.grabpanda.dao.RoleDao;
import com.example.grabpanda.dao.UserDao;
import com.example.grabpanda.entity.Restaurant;
import com.example.grabpanda.entity.User;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class GrabPandaApplication {

    public static void main(String[] args) {
        SpringApplication.run(GrabPandaApplication.class, args);
    }

    @Bean @Profile("Users")
    CommandLineRunner initUsers(
            RoleDao roleDao,
            UserDao userDao,
            PasswordEncoder passwordEncoder,
            RestaurantDao restaurantDao
    ) {
        return args -> {
            // 1. Create Default Admin User
            if (!userDao.existsByUsername("admin")) {
                User admin = new User();
                admin.setUsername("admin");
                admin.setEmail("admin@grabpanda.com");
                admin.setPassword(passwordEncoder.encode("password123"));
                admin.setPhoneNumber("09111222333");
                admin.setEnabled(true);
                admin.getRoles().add(roleDao.findByRoleName("ROLE_ADMIN").orElseThrow());
                userDao.save(admin);
                System.out.println("Created Test User: admin (Password: password123)");
            }

            // 2. Create Default Restaurant Owner & Sample Restaurant
            if (!userDao.existsByUsername("restaurant1")) {
                User owner = new User();
                owner.setUsername("restaurant1");
                owner.setEmail("restaurant1@grabpanda.com");
                owner.setPassword(passwordEncoder.encode("password123"));
                owner.setPhoneNumber("09444555666");
                owner.setEnabled(true);
                owner.getRoles().add(roleDao.findByRoleName("ROLE_RESTAURANT").orElseThrow());
                User savedOwner = userDao.save(owner);

                Restaurant restaurant = new Restaurant();
                restaurant.setRestaurantName("Panda Gourmet Kitchen");
                restaurant.setAddress("Downtown Yangon");
                restaurant.setOwner(savedOwner);
                restaurantDao.save(restaurant);

                System.out.println("Created Test Restaurant Owner: restaurant1 (Password: password123)");
            }

            // 3. Create Default Rider User
            if (!userDao.existsByUsername("rider1")) {
                User rider = new User();
                rider.setUsername("rider1");
                rider.setEmail("rider1@grabpanda.com");
                rider.setPassword(passwordEncoder.encode("password123"));
                rider.setPhoneNumber("09777888999");
                rider.setEnabled(true);
                rider.getRoles().add(roleDao.findByRoleName("ROLE_RIDER").orElseThrow());
                userDao.save(rider);
                System.out.println("Created Test Rider: rider1 (Password: password123)");
            }
        };
    }
}