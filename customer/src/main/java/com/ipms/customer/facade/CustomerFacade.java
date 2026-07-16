package com.ipms.customer.facade;

import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;

import java.math.BigDecimal;
import java.util.List;

public interface CustomerFacade {

    CustomerDTO createCustomer(CustomerDTO customerDTO);
    CustomerDTO updateCustomer(CustomerDTO customerDTO);
    CustomerDTO getCustomerById(Long customerId);
    List<CustomerDTO> getAllCustomer();
    void deleteCustomer(Long customerId);

    Double getMonthlyInsurancePremium(InsurancePolicyType insurancePolicyType,
                                      Integer age,
                                      Double insuranceCoverageAmount);

    Double getPensionForecast(PensionPlanType pensionPlanType,
                              Double monthlyPensionContribution,
                              Integer age,
                              Integer retirementAge);


}
