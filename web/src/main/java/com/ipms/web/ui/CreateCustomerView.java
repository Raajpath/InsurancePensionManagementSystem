package com.ipms.web.ui;

import com.google.gwt.user.client.Window;
import com.google.gwt.user.client.rpc.AsyncCallback;
import com.google.gwt.user.client.ui.*;
import com.imps.common.dto.CustomerDTO;

public class CreateCustomerView extends AbstractCustomerView {

    private final Button saveButton = new Button("Save");

    public CreateCustomerView() {
        super("Create Customer");

        buildButtons();

        initWidget(root);
    }

    private void buildButtons() {

        HorizontalPanel panel = new HorizontalPanel();
        panel.setSpacing(15);

        saveButton.addStyleName("save-btn");
        cancelButton.addStyleName("cancel-btn");
        panel.add(saveButton);
        panel.add(cancelButton);


        root.add(panel);

        saveButton.addClickHandler(event -> saveCustomer());
    }

    private void saveCustomer() {

        if (!validateCustomerDetails()) {
            return;
        }

        CustomerDTO customerDTO = createDTO();

        customerRpcServiceAsync.createCustomer(
                customerDTO,
                new AsyncCallback<CustomerDTO>() {
                    @Override
                    public void onFailure(Throwable caught) {
                        Window.alert(caught.getMessage());
                    }

                    @Override
                    public void onSuccess(CustomerDTO result) {
                        Window.alert("Customer added successfully");
                        goToDashboard();
                    }
                }
        );
    }


}
