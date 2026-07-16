package com.ipms.customer.command;

import com.imps.common.dto.CustomerDTO;
import com.ipms.customer.facade.CustomerFacade;
import com.ipms.customer.service.CustomerService;

import java.util.List;

public class GetAllCustomerCommand implements Command<List<CustomerDTO>>{

    private final CustomerFacade customerFacade;

    public GetAllCustomerCommand(CustomerFacade customerFacade){
        this.customerFacade=customerFacade;
    }


    @Override
    public List<CustomerDTO> execute() {
        return customerFacade.getAllCustomer();
    }


}
