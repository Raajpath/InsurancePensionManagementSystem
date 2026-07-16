package com.imps.persistence.entity;


import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("PENSION_ONLY")
public class PensionOnlyCustomer extends Customer{

    public PensionOnlyCustomer(){
        super();
    }

}
