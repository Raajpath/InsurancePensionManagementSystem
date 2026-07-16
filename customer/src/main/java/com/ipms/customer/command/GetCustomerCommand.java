package com.ipms.customer.command;

import com.imps.common.dto.CustomerDTO;
import com.ipms.customer.facade.CustomerFacade;
import com.ipms.customer.service.CustomerService;

public class GetCustomerCommand implements Command<CustomerDTO> {

    private final CustomerFacade customerFacade;
    private final Long customerId;

    public GetCustomerCommand(CustomerFacade customerFacade, Long customerId){
        this.customerFacade=customerFacade;
        this.customerId=customerId;
    }

    @Override
    public CustomerDTO execute() {
        return customerFacade.getCustomerById(customerId);
    }

}
