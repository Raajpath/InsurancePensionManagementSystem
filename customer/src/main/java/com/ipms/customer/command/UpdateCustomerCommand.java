package com.ipms.customer.command;

import com.imps.common.dto.CustomerDTO;
import com.ipms.customer.facade.CustomerFacade;


public class UpdateCustomerCommand implements Command<CustomerDTO>{

    private final CustomerFacade customerFacade;
    private final CustomerDTO customerDTO;

    public UpdateCustomerCommand(CustomerFacade customerFacade,CustomerDTO customerDTO){
        this.customerFacade=customerFacade;
        this.customerDTO=customerDTO;
    }

    @Override
    public CustomerDTO execute() {
        return customerFacade.updateCustomer(customerDTO);
    }
}
