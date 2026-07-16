package com.ipms.web.server;

import com.google.gwt.user.server.rpc.RemoteServiceServlet;
import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;
import com.ipms.customer.command.*;
import com.ipms.customer.facade.CustomerFacade;
import com.ipms.customer.facade.CustomerFacadeImpl;
import com.ipms.web.service.CustomerRpcService;

import java.util.List;

public class CustomerRpcServiceImpl extends RemoteServiceServlet implements CustomerRpcService
{

    private final CustomerFacade facade = new CustomerFacadeImpl();

    @Override
    public CustomerDTO createCustomer(CustomerDTO customerDTO) {
        return new CreateCustomerCommand(facade, customerDTO).execute();
    }

    @Override
    public CustomerDTO updateCustomer(CustomerDTO customerDTO) {
        return new UpdateCustomerCommand(facade,customerDTO).execute();
    }

    @Override
    public CustomerDTO getCustomerById(Long customerId) {
        return new GetCustomerCommand(facade,customerId).execute();
    }

    @Override
    public List<CustomerDTO> getAllCustomers() {
        return new GetAllCustomerCommand(facade).execute();
    }

    @Override
    public void deleteCustomer(Long customerId) {
        new DeleteCustomerCommand(facade,customerId).execute();
    }

    @Override
    public Double getMonthlyInsurancePremium(InsurancePolicyType insurancePolicyType, Integer age, Double insuranceCoverageAmount) {
        return facade.getMonthlyInsurancePremium(insurancePolicyType,age,insuranceCoverageAmount);
    }

    @Override
    public Double getPensionForecast(PensionPlanType pensionPlanType, Double monthlyPensionContribution, Integer age, Integer retirementAge) {
        return facade.getPensionForecast(pensionPlanType,monthlyPensionContribution,age,retirementAge);
    }

}
