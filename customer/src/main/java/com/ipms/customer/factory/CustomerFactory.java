package com.ipms.customer.factory;

import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;
import com.imps.persistence.entity.Customer;
import com.imps.persistence.entity.InsuranceAndPensionCustomer;
import com.imps.persistence.entity.InsuranceOnlyCustomer;
import com.imps.persistence.entity.PensionOnlyCustomer;
import com.ipms.customer.mapper.CustomerMapper;

import java.math.BigDecimal;

public class CustomerFactory {
    private CustomerFactory() {

    }

    public static Customer createCustomer(CustomerDTO customerDTO) {
        Customer customer;
        boolean hasInsurance = customerDTO.getInsurancePolicyType() != InsurancePolicyType.NONE;
        boolean hasPension = customerDTO.getPensionPlanType() != PensionPlanType.NONE;

        if (hasInsurance && hasPension) {
            customer = new InsuranceAndPensionCustomer();
        } else if (hasInsurance) {
            customer = new InsuranceOnlyCustomer();
        } else if (hasPension) {
            customer = new PensionOnlyCustomer();
        } else {
            throw new IllegalArgumentException(
                    "Customer must have Insurance, Pension or both."
            );
        }
        Customer customerEntity = CustomerMapper.toEntity(customerDTO, customer);
        return customer;
    }

}
