package com.ipms.web.service;

import com.google.gwt.user.client.rpc.AsyncCallback;
import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;

import java.util.List;

public interface CustomerRpcServiceAsync {


    void createCustomer(CustomerDTO customerDTO, AsyncCallback<CustomerDTO> customerDTOAsyncCallback);
    void updateCustomer(CustomerDTO customerDTO,AsyncCallback<CustomerDTO> customerDTOAsyncCallback);
    void getCustomerById(Long customerId, AsyncCallback<CustomerDTO> customerIdAsync);
    void getAllCustomers(AsyncCallback<List<CustomerDTO>> customerDTOList);
    void deleteCustomer(Long customerId, AsyncCallback<Void> callback);

    void getMonthlyInsurancePremium(InsurancePolicyType insurancePolicyType,
                                      Integer age,
                                      Double insuranceCoverageAmount,
                                      AsyncCallback<Double> callback);

    void getPensionForecast(    PensionPlanType pensionPlanType,
                                Double monthlyPensionContribution,
                                Integer age,
                                Integer retirementAge, AsyncCallback<Double> callback);




}
