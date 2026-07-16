package com.imps.persistence.entity;


import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("INSURANCE_ONLY")
public class InsuranceOnlyCustomer extends Customer {

    public InsuranceOnlyCustomer(){
        super();
    }

}
