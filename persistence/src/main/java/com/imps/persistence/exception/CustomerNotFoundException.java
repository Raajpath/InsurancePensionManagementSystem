package com.imps.persistence.exception;

public class CustomerNotFoundException extends RuntimeException {

    public CustomerNotFoundException(Long customerId){
        super("Customer Not Found with id: "+customerId);
    }

}
