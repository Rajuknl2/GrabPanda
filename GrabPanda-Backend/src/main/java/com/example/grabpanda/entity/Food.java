package com.example.grabpanda.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "foods")
public class Food extends IdClass {


    private String foodName;
    private String description;
    private BigDecimal price;
    private String imageUrl;
    private boolean available = true;
    @ManyToOne
    @JoinColumn(name = "category_id")
    private  Category category;
    @ManyToOne
    @JoinColumn(name = "restaurant_id")
    private Restaurant restaurant;

}
