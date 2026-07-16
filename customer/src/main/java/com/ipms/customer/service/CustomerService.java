package com.ipms.customer.service;

import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;
import com.imps.persistence.entity.Customer;

import java.util.List;

public interface CustomerService {


    CustomerDTO createCustomer(CustomerDTO customerDTO);
    CustomerDTO updateCustomer(CustomerDTO customerDTO);
    void deleteCustomer(Long customerId);
    CustomerDTO getCustomerById(Long customerId);
    List<CustomerDTO> getAllCustomers();

    Double getMonthlyInsurancePremium(InsurancePolicyType insurancePolicyType,
                                      Integer age,
                                      Double insuranceCoverageAmount);
    Double getPensionForecast(PensionPlanType pensionPlanType,
                              Double monthlyPensionContribution,
                              Integer age,
                              Integer retirementAge);


}
