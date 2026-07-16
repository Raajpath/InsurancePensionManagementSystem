package com.ipms.customer.mapper;

import com.imps.common.dto.CustomerDTO;
import com.imps.persistence.entity.Customer;

import java.math.BigDecimal;

public class CustomerMapper {

    public CustomerMapper(){

    }

    public static Customer toEntity(CustomerDTO customerDTO,Customer customer){
        if(customerDTO.getCustomerId()!=null){
            customer.setCustomerId(customerDTO.getCustomerId());
        }

        customer.setName(customerDTO.getName());
        customer.setAge(customerDTO.getAge());
        if(customerDTO.getInsurancePolicyType()!=null){
            customer.setInsurancePolicyType(customerDTO.getInsurancePolicyType());
        }
        if(customerDTO.getMonthlyInsurancePremium()!=null){
            customer.setMonthlyInsurancePremium(BigDecimal.valueOf(customerDTO.getMonthlyInsurancePremium()));
        }
        if(customerDTO.getInsuranceCoverageAmount()!=null){
            customer.setInsuranceCoverageAmount(BigDecimal.valueOf(customerDTO.getInsuranceCoverageAmount()));
        }
        if(customerDTO.getPensionPlanType() != null){
            customer.setPensionPlanType(customerDTO.getPensionPlanType());
        }
        if(customerDTO.getMonthlyPensionContribution() != null){
            customer.setMonthlyPensionContribution(BigDecimal.valueOf(customerDTO.getMonthlyPensionContribution()));
        }
        customer.setRetirementAge(customerDTO.getRetirementAge());
        customer.setNomineeName(customerDTO.getNomineeName());
        if(customerDTO.getPensionForecast() != null){
            customer.setPensionForecast(BigDecimal.valueOf(customerDTO.getPensionForecast()));
        }

        return customer;
    }

    public static CustomerDTO toDto(Customer customer) {
        CustomerDTO customerDTO = new CustomerDTO();

        customerDTO.setCustomerId(customer.getCustomerId());
        customerDTO.setName(customer.getName());
        customerDTO.setAge(customer.getAge());
        if(customer.getInsurancePolicyType() != null){
            customerDTO.setInsurancePolicyType(customer.getInsurancePolicyType());
        }
        if(customer.getCustomerType()!=null){
            customerDTO.setCustomerType(customer.getCustomerType());
        }

        if(customer.getMonthlyInsurancePremium()!=null){
            customerDTO.setMonthlyInsurancePremium(customer.getMonthlyInsurancePremium().doubleValue());
        }
        if(customer.getInsuranceCoverageAmount()!=null){
            customerDTO.setInsuranceCoverageAmount(customer.getInsuranceCoverageAmount().doubleValue());
        }
        if(customer.getPensionPlanType()!=null){
            customerDTO.setPensionPlanType(customer.getPensionPlanType());
        }
        if(customer.getMonthlyPensionContribution()!=null){
            customerDTO.setMonthlyPensionContribution(customer.getMonthlyPensionContribution().doubleValue());
        }
        if(customer.getPensionForecast()!=null){
            customerDTO.setPensionForecast(customer.getPensionForecast().doubleValue());
        }

        customerDTO.setRetirementAge(customer.getRetirementAge());
        customerDTO.setNomineeName(customer.getNomineeName());


        return customerDTO;

    }
}
