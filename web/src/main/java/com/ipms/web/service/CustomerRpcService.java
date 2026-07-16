package com.ipms.web.service;

import com.google.gwt.user.client.rpc.RemoteService;
import com.google.gwt.user.client.rpc.RemoteServiceRelativePath;
import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;

import java.util.List;

@RemoteServiceRelativePath("customerService")
public interface CustomerRpcService extends RemoteService {
    CustomerDTO createCustomer(CustomerDTO customerDTO);
    CustomerDTO updateCustomer(CustomerDTO customerDTO);
    CustomerDTO getCustomerById(Long customerId);
    List<CustomerDTO> getAllCustomers();
    void deleteCustomer(Long customerId);
    Double getMonthlyInsurancePremium(InsurancePolicyType insurancePolicyType,
                                      Integer age,
                                      Double insuranceCoverageAmount);
    Double getPensionForecast(PensionPlanType pensionPlanType,
                              Double monthlyPensionContribution,
                              Integer age,
                              Integer retirementAge);
}
