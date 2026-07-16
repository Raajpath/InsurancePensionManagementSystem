package com.ipms.customer.command;

import com.imps.common.dto.CustomerDTO;
import com.ipms.customer.facade.CustomerFacade;

public class CreateCustomerCommand implements Command<CustomerDTO> {

    private final CustomerFacade customerFacade;
    private final CustomerDTO customerDTO;


    public CreateCustomerCommand(CustomerFacade customerFacade, CustomerDTO customerDTO){
        this.customerFacade=customerFacade;
        this.customerDTO=customerDTO;
    }


    @Override
    public CustomerDTO execute() {
        return customerFacade.createCustomer(customerDTO);
    }
}
