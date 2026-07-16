package com.imps.common.util;

import com.imps.common.constants.ApplicationConstants;
import com.imps.common.dto.CustomerDTO;
import com.imps.common.exception.ValidationException;

import java.util.ArrayList;
import java.util.List;

public final class ValidationUtil {

    private ValidationUtil(){
    }


    public static void validateCustomerDTO(CustomerDTO customerDTO){

        List<String> errors = new ArrayList<>();

        if (customerDTO.getName() == null || customerDTO.getName().trim().isEmpty()) {
            errors.add("Customer name is required");
        }

        if (customerDTO.getAge() < ApplicationConstants.MINIMUM_AGE) {
            errors.add("Customer age must be at least " + ApplicationConstants.MINIMUM_AGE);
        }

        if (customerDTO.getNomineeName() == null || customerDTO.getNomineeName().trim().isEmpty()) {
            errors.add("Nominee name is required");
        }

        if (!errors.isEmpty()) {
            throw new ValidationException(String.join(", ", errors));
        }


    }

}
