package com.ipms.customer.facade;

import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;
import com.imps.persistence.entity.Customer;
import com.ipms.customer.mapper.CustomerMapper;
import com.ipms.customer.service.CustomerService;
import com.ipms.customer.service.CustomerServiceImpl;
import com.ipms.insurance.service.InsuranceService;
import com.ipms.pension.service.PensionService;

import java.util.List;

public class CustomerFacadeImpl implements CustomerFacade{

    private final CustomerService customerService = new CustomerServiceImpl();

    @Override
    public CustomerDTO createCustomer(CustomerDTO customerDTO) {
        return customerService.createCustomer(customerDTO);
    }

    @Override
    public CustomerDTO updateCustomer(CustomerDTO customerDTO) {
        return customerService.updateCustomer(customerDTO);
    }

    @Override
    public CustomerDTO getCustomerById(Long customerId) {
        return customerService.getCustomerById(customerId);
    }

    @Override
    public List<CustomerDTO> getAllCustomer() {
        return customerService.getAllCustomers();
    }

    @Override
    public void deleteCustomer(Long customerId) {
        customerService.deleteCustomer(customerId);
    }

    @Override
    public Double getMonthlyInsurancePremium(InsurancePolicyType insurancePolicyType,
                                             Integer age,
                                             Double insuranceCoverageAmount) {

        return customerService.getMonthlyInsurancePremium(insurancePolicyType,age,insuranceCoverageAmount);

    }

    @Override
    public Double getPensionForecast(PensionPlanType pensionPlanType,
                                     Double monthlyPensionContribution,
                                     Integer age,
                                     Integer retirementAge) {
        return customerService.getPensionForecast(pensionPlanType,monthlyPensionContribution,age,retirementAge);
    }

}
