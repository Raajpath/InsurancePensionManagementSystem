package com.ipms.customer.command;

import com.ipms.customer.facade.CustomerFacade;
import com.ipms.customer.service.CustomerService;

public class DeleteCustomerCommand implements Command<Void> {
    private final CustomerFacade customerFacade;
    private final Long customerId;

    public DeleteCustomerCommand(CustomerFacade customerFacade,Long customerId){
        this.customerFacade = customerFacade;
        this.customerId = customerId;
    }

    @Override
    public Void execute() {
        customerFacade.deleteCustomer(customerId);
        return null;
    }
}
