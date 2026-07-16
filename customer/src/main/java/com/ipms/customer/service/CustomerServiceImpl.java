package com.ipms.customer.service;

import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;
import com.imps.common.util.ValidationUtil;
import com.imps.persistence.dao.CustomerDAO;
import com.imps.persistence.dao.CustomerDaoImpl;
import com.imps.persistence.entity.Customer;
import com.imps.persistence.exception.CustomerNotFoundException;
import com.ipms.customer.factory.CustomerFactory;
import com.ipms.customer.mapper.CustomerMapper;
import com.ipms.insurance.service.InsuranceService;
import com.ipms.pension.service.PensionService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

public class CustomerServiceImpl implements CustomerService{

    CustomerDAO customerDAO = new CustomerDaoImpl();
    InsuranceService insuranceService = new InsuranceService();
    PensionService pensionService = new PensionService();

    @Override
    public CustomerDTO createCustomer(CustomerDTO customerDTO) {
        ValidationUtil.validateCustomerDTO(customerDTO);
        Customer customer = CustomerFactory.createCustomer(customerDTO);

        Customer savedCustomer = customerDAO.save(customer);
        return CustomerMapper.toDto(savedCustomer);

    }

    @Override
    public CustomerDTO updateCustomer(CustomerDTO customerDTO) {
        ValidationUtil.validateCustomerDTO(customerDTO);
        Customer customer = CustomerFactory.createCustomer(customerDTO);
        Customer customerById = customerDAO.findById(customerDTO.getCustomerId()).orElseThrow(
                () -> new CustomerNotFoundException(customerDTO.getCustomerId()));
        customer.setCreatedOn(customerById.getCreatedOn());
        customer.setUpdatedOn(LocalDateTime.now());
        Customer update = customerDAO.update(customer);
        return CustomerMapper.toDto(customer);
    }

    @Override
    public void deleteCustomer(Long customerId) {
        getCustomerById(customerId);
        customerDAO.delete(customerId);
    }

    @Override
    public CustomerDTO getCustomerById(Long customerId) {
        Customer customerById = customerDAO.findById(customerId).orElseThrow(
                () -> new CustomerNotFoundException(customerId));
        return CustomerMapper.toDto(customerById);
    }

    @Override
    public List<CustomerDTO> getAllCustomers() {
        return customerDAO.findAll()
                .stream()
                .map(CustomerMapper::toDto)
                .collect(Collectors.toList());

    }

    @Override
    public Double getMonthlyInsurancePremium(InsurancePolicyType insurancePolicyType,
                                             Integer age,
                                             Double insuranceCoverageAmount) {
        return insuranceService.processInsurance(insurancePolicyType,age,insuranceCoverageAmount);
    }

    @Override
    public Double getPensionForecast(PensionPlanType pensionPlanType,
                                     Double monthlyPensionContribution,
                                     Integer age,
                                     Integer retirementAge) {
        return pensionService.processPension(pensionPlanType,monthlyPensionContribution,age,retirementAge);
    }
}
