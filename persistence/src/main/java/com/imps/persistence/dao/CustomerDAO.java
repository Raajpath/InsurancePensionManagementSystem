package com.imps.persistence.dao;

import com.imps.persistence.entity.Customer;

import java.util.List;
import java.util.Optional;

public interface CustomerDAO {

    Customer save(Customer customer);

    Customer update(Customer customer);

    Optional<Customer> findById(Long customerId);

    List<Customer> findAll();

    void delete(Long customerId);

}
