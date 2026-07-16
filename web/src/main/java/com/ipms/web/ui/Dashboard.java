package com.ipms.web.ui;

import com.google.gwt.cell.client.ButtonCell;
import com.google.gwt.cell.client.TextCell;
import com.google.gwt.core.client.GWT;
import com.google.gwt.user.cellview.client.CellTable;
import com.google.gwt.user.cellview.client.Column;
import com.google.gwt.user.client.Window;
import com.google.gwt.user.client.rpc.AsyncCallback;
import com.google.gwt.user.client.ui.*;
import com.imps.common.dto.CustomerDTO;
import com.ipms.web.service.CustomerRpcService;
import com.ipms.web.service.CustomerRpcServiceAsync;


import java.util.List;

public class Dashboard extends Composite {

    private final VerticalPanel root =
            new VerticalPanel();
    private final Button addCustomerButton = new Button("Add Customer");

    private final CellTable<CustomerDTO> table = new CellTable<>();
    private final CustomerRpcServiceAsync serviceAsync = GWT.create(CustomerRpcService.class);

    private final TextBox searchBox = new TextBox();
    private final Button searchButton = new Button("Search");
    private final Button showAllButton = new Button("Show All");


    public Dashboard() {

        root.setWidth("100%");
        root.setSpacing(20);
        root.setHorizontalAlignment(HasHorizontalAlignment.ALIGN_CENTER);
        root.add(new HTML("<h2>Insurance & Pension Dashboard</h2>"));
        addCustomerButton.setStyleName("add-btn");
        root.add(addCustomerButton);

        HorizontalPanel searchPanel = new HorizontalPanel();
        searchPanel.setSpacing(10);
        searchBox.getElement()
                .setPropertyString("placeholder",
                        "Enter Customer ID");

        searchPanel.setStyleName("search-panel");
        searchPanel.add(searchBox);
        searchPanel.add(searchButton);
        searchPanel.add(showAllButton);
        root.add(searchPanel);
        createColumns();
        table.setWidth("95%");
        table.setVisibleRange(0, 50);
        root.add(table);
        root.setStyleName("form-container");
        initWidget(root);
        registerEvents();
        registerSearch();
        loadCustomers();

    }


    private void registerEvents() {
        addCustomerButton.addClickHandler(event -> {
            RootPanel.get().clear();
            RootPanel.get().add(new CreateCustomerView());
        });

    }

    private void registerSearch() {

        searchButton.addClickHandler(event -> {

            String value = searchBox.getText().trim();

            if(value.isEmpty()) {
                loadCustomers();
                return;
            }

            Long customerId;

            try {
                customerId = Long.parseLong(value);
            } catch (NumberFormatException e) {
                Window.alert("Please enter a valid Employee ID");
                return;
            }

            serviceAsync.getCustomerById(
                    customerId,
                    new AsyncCallback<CustomerDTO>() {
                        @Override
                        public void onFailure(Throwable caught) {
                            Window.alert("Customer not found");
                        }

                        @Override
                        public void onSuccess(CustomerDTO result) {
                            if(result == null) {
                                Window.alert("Customer not found");
                                return;
                            }

                            table.setRowCount(1);

                            table.setRowData(
                                    java.util.Collections
                                            .singletonList(result)
                            );

                        }
                    });
        });



        showAllButton.addClickHandler(event -> {
            searchBox.setText("");
            loadCustomers();
        });

    }

    private void createColumns() {
        createIdColumn();
        createCustomerTypeColumn();
        createNameColumn();
        createAgeColumn();
        createInsurancePolicyTypeColumn();
        createInsuranceCoverageAmountColumn();
        createMonthlyInsurancePremiumColumn();
        createPensionPlanTypeColumn();
        createMonthlyPensionContributionColumn();
        createPensionForecastColumn();
        createRetirementAgeColumn();
        createNomineeNameColumn();
        createEditButton();
        createDeleteButton();

    }

    private void createNomineeNameColumn() {
        Column<CustomerDTO, String> nameColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return object.getNomineeName();
                    }
                };
        table.addColumn(nameColumn, "Nominee Name");
    }

    private void createRetirementAgeColumn() {
        Column<CustomerDTO, String> ageColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getRetirementAge());
                    }
                };
        table.addColumn(ageColumn, "Retirement Age");
    }

    private void createPensionForecastColumn(){
        Column<CustomerDTO, String> pensionForecastColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getPensionForecast());
                    }
                };
        table.addColumn(pensionForecastColumn, "Pension Forecast");

    }

    private void createMonthlyPensionContributionColumn() {
        Column<CustomerDTO, String> monthlyPensionContributionColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getMonthlyPensionContribution());
                    }
                };
        table.addColumn(monthlyPensionContributionColumn, "Monthly Pension Contribution ");
    }

    private void createPensionPlanTypeColumn() {
        Column<CustomerDTO, String> pensionPlanTypeColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getPensionPlanType());
                    }
                };
        table.addColumn(pensionPlanTypeColumn, "Pension Plan Type ");

    }

    private void createMonthlyInsurancePremiumColumn(){
        Column<CustomerDTO, String> monthlyInsurancePremiumColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getMonthlyInsurancePremium());
                    }
                };
        table.addColumn(monthlyInsurancePremiumColumn, "Monthly Insurance Premium");
    }

    private void createInsuranceCoverageAmountColumn() {
        Column<CustomerDTO, String> insuranceCoverageAmount =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getInsuranceCoverageAmount());
                    }
                };
        table.addColumn(insuranceCoverageAmount, "Insurance Coverage Amount");
    }

    private void createInsurancePolicyTypeColumn() {
        Column<CustomerDTO, String> insurancePolicyTypeColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getInsurancePolicyType());
                    }
                };
        table.addColumn(insurancePolicyTypeColumn, "Insurance Policy Type");

    }

    private void createCustomerTypeColumn() {
        Column<CustomerDTO, String> customerTypeColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getCustomerType());
                    }
                };
        table.addColumn(customerTypeColumn, "Customer Type");

    }

    private void createAgeColumn() {
        Column<CustomerDTO, String> ageColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getAge());
                    }
                };
        table.addColumn(ageColumn, "Age");
    }

    private void createNameColumn() {
        Column<CustomerDTO, String> nameColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return object.getName();
                    }
                };
        table.addColumn(nameColumn, "Name");
    }

    private void createIdColumn() {
        Column<CustomerDTO, String> idColumn =
                new Column<CustomerDTO, String>(new TextCell()) {
                    @Override
                    public String getValue(CustomerDTO object) {
                        return String.valueOf(object.getCustomerId());
                    }
                };
        table.addColumn(idColumn, "ID");
    }

    private void createEditButton() {
       Column<CustomerDTO,String> editColumn = new Column<CustomerDTO, String>(new ButtonCell()) {

            @Override
            public String getValue(CustomerDTO object) {
                return "Edit";
            }
        };

       editColumn.setFieldUpdater((index,customerDTO,value) ->{
           RootPanel.get().clear();
           RootPanel.get().add(new EditCustomerView(customerDTO.getCustomerId()));
       });
       table.addColumn(editColumn,"");
    }

    private void createDeleteButton(){
        Column<CustomerDTO,String> deleteColumn = new Column<CustomerDTO, String>(new ButtonCell()) {
            @Override
            public String getValue(CustomerDTO object) {
                return "Delete";
            }
        };

        deleteColumn.setFieldUpdater(
                (index,customer,value)->{

                    boolean confirm = Window.confirm("Delete Customer?");

                    if (confirm){
                        serviceAsync.deleteCustomer(
                                customer.getCustomerId(),
                                new AsyncCallback<Void>() {
                                    @Override
                                    public void onFailure(Throwable caught) {
                                        Window.alert(caught.getMessage());
                                    }

                                    @Override
                                    public void onSuccess(Void result) {
                                        Window.alert("Customer with id: "+customer.getCustomerId()+" deleted successfully");
                                        loadCustomers();
                                    }
                                }
                        );
                    }
                    });
        table.addColumn(deleteColumn,"");
    }

    private void loadCustomers(){
        serviceAsync.getAllCustomers(
                new AsyncCallback<List<CustomerDTO>>() {
                    @Override
                    public void onFailure(Throwable caught) {
                        Window.alert("Unable to load customers");
                    }

                    @Override
                    public void onSuccess(List<CustomerDTO> result) {
                        table.setRowData(result);
                    }
                }
        );
    }

}
