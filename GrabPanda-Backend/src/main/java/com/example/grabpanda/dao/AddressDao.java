package com.example.grabpanda.dao;

import com.example.grabpanda.entity.Address;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface AddressDao extends JpaRepository<Address, UUID> {

    List<Address> findByUserId(UUID userId);
}