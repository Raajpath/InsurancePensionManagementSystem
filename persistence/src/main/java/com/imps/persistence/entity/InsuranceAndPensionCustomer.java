package com.imps.persistence.entity;


import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("INSURANCE_AND_PENSION")
public class InsuranceAndPensionCustomer extends Customer{

    public InsuranceAndPensionCustomer(){
        super();
    }

}
