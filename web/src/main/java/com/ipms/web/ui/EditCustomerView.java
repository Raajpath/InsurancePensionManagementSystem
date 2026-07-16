package com.ipms.web.ui;

import com.google.gwt.user.client.Window;
import com.google.gwt.user.client.rpc.AsyncCallback;
import com.google.gwt.user.client.ui.*;
import com.imps.common.dto.CustomerDTO;


public class EditCustomerView  extends AbstractCustomerView {

    private final Button updateButton = new Button("Update");

    private final Long customerId;

    public EditCustomerView(Long customerId) {
        super("Update Customer");

        this.customerId = customerId;

        loadCustomer();
        buildButtons();

        initWidget(root);
    }

    private void buildButtons() {

        HorizontalPanel panel = new HorizontalPanel();
        panel.setSpacing(15);
        updateButton.setStyleName("update-btn");
        cancelButton.setStyleName("cancel-btn");

        panel.add(updateButton);
        panel.add(cancelButton);

        root.add(panel);

        updateButton.addClickHandler(event -> updateCustomer());
    }

    private void loadCustomer() {

        customerRpcServiceAsync.getCustomerById(
                customerId,
                new AsyncCallback<CustomerDTO>() {
                    @Override
                    public void onFailure(Throwable caught) {
                        Window.alert("Unable to load customer");
                    }

                    @Override
                    public void onSuccess(CustomerDTO result) {
                        populate(result);
                    }
                }
        );
    }

    private void updateCustomer() {

        if (!validateCustomerDetails()) {
            return;
        }

        CustomerDTO customerDTO = createDTO();
        customerDTO.setCustomerId(customerId);

        customerRpcServiceAsync.updateCustomer(
                customerDTO,
                new AsyncCallback<CustomerDTO>() {
                    @Override
                    public void onFailure(Throwable caught) {
                        Window.alert(caught.getMessage());
                    }

                    @Override
                    public void onSuccess(CustomerDTO result) {
                        Window.alert("Customer updated successfully");
                        goToDashboard();
                    }
                }
        );
    }

}
