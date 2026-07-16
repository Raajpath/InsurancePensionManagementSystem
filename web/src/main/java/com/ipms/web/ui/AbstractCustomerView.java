package com.ipms.web.ui;

import com.google.gwt.core.client.GWT;
import com.google.gwt.user.client.Window;
import com.google.gwt.user.client.rpc.AsyncCallback;
import com.google.gwt.user.client.ui.*;
import com.imps.common.dto.CustomerDTO;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;
import com.ipms.web.service.CustomerRpcService;
import com.ipms.web.service.CustomerRpcServiceAsync;

public class AbstractCustomerView extends Composite {

    protected final CustomerRpcServiceAsync customerRpcServiceAsync =
            GWT.create(CustomerRpcService.class);

    protected final VerticalPanel root = new VerticalPanel();

    protected final TextBox nameTextBox = new TextBox();
    protected final IntegerBox ageBox = new IntegerBox();
    protected final TextBox nomineeNameTextBox = new TextBox();

    protected final ListBox insurancePolicyTypeListBox = new ListBox();
    protected final DoubleBox insuranceCoverageAmount = new DoubleBox();
    protected final DoubleBox monthlyInsurancePremiumAmount = new DoubleBox();

    protected final ListBox pensionTypeListBox = new ListBox();
    protected final DoubleBox monthlyPensionContributionTextBox = new DoubleBox();
    protected final IntegerBox retirementAgeTextBox = new IntegerBox();
    protected final DoubleBox pensionForecastBox = new DoubleBox();
    private String previousInsuranceType = "NONE";

    protected final Button premiumButton = new Button("Calculate Premium");
    protected final Button pensionForecastButton = new Button("Calculate Forecast");
    protected final Button cancelButton = new Button("Cancel");

    protected DisclosurePanel insurancePanel = new DisclosurePanel("Insurance Details");
    protected DisclosurePanel pensionPanel = new DisclosurePanel("Pension Details");

    protected AbstractCustomerView(String heading) {
        root.setWidth("100%");
        root.setSpacing(20);
        root.setHorizontalAlignment(HasHorizontalAlignment.ALIGN_CENTER);

        root.add(new HTML("<h2>" + heading + "</h2>"));

        buildCustomerPanel();
        buildInsurancePanel();
        buildPensionPanel();

        registerCommonEvents();
    }

    private void registerCommonEvents() {
        cancelButton.addClickHandler(event -> goToDashboard());

        premiumButton.addClickHandler(event -> calculateMonthlyInsurancePremium());

        pensionForecastButton.addClickHandler(event -> calculatePensionForecast());
    }

    protected void goToDashboard() {
        RootPanel.get().clear();
        RootPanel.get().add(new Dashboard());
    }

    protected void calculateMonthlyInsurancePremium() {

        if (!validateInsurancePanelDetails()) {
            return;
        }

        customerRpcServiceAsync.getMonthlyInsurancePremium(
                InsurancePolicyType.valueOf(insurancePolicyTypeListBox.getSelectedItemText()),
                ageBox.getValue(),
                insuranceCoverageAmount.getValue(),
                new AsyncCallback<Double>() {
                    @Override
                    public void onFailure(Throwable caught) {
                        Window.alert(caught.getMessage());
                    }

                    @Override
                    public void onSuccess(Double result) {
                        monthlyInsurancePremiumAmount.setValue(result);
                    }
                }
        );
    }

    protected void calculatePensionForecast() {

        if (!validatePensionPanelDetails()) {
            return;
        }

        customerRpcServiceAsync.getPensionForecast(
                PensionPlanType.valueOf(pensionTypeListBox.getSelectedItemText()),
                monthlyPensionContributionTextBox.getValue(),
                ageBox.getValue(),
                retirementAgeTextBox.getValue(),
                new AsyncCallback<Double>() {
                    @Override
                    public void onFailure(Throwable caught) {
                        Window.alert(caught.getMessage());
                    }

                    @Override
                    public void onSuccess(Double result) {
                        pensionForecastBox.setValue(result);
                    }
                }
        );
    }

    protected boolean validateInsurancePanelDetails() {

        if (insurancePolicyTypeListBox.getSelectedItemText().equals("NONE")) {
            Window.alert("Please select a valid Insurance Policy Type");
            return false;
        }

        if (insuranceCoverageAmount.getValue() == null) {
            Window.alert("Insurance Coverage Amount is required");
            return false;
        }

        if (insuranceCoverageAmount.getValue() < 10000.0) {
            Window.alert("Insurance Coverage amount must be greater than 10000.0");
            return false;
        }

        return true;
    }

    protected boolean validatePensionPanelDetails() {

        if (pensionTypeListBox.getSelectedItemText().equals("NONE")) {
            Window.alert("Please select a valid Pension Plan Type");
            return false;
        }

        if(retirementAgeTextBox.getValue() == null){
            Window.alert("Please Enter Retirement Age");
            return false;
        }

        if(retirementAgeTextBox.getValue()<=50){
            Window.alert("Retirement age must be above 50 years of age");
            return false;
        }


        if (monthlyPensionContributionTextBox.getValue() == null) {
            Window.alert("Monthly Pension Contribution is required");
            return false;
        }

        if (monthlyPensionContributionTextBox.getValue() < 1000.0) {
            Window.alert("Minimum Monthly Pension contribution should be 1000.0");
            return false;
        }

        return true;
    }

    protected boolean validateCustomerDetails() {

        if (nameTextBox.getText().trim().isEmpty()) {
            Window.alert("Name is required");
            return false;
        }

        if (ageBox.getValue() == null) {
            Window.alert("Age is required");
            return false;
        }

        if (ageBox.getValue() < 18) {
            Window.alert("Age must be greater than or equal to 18");
            return false;
        }

        boolean noInsuranceSelected =
                insurancePolicyTypeListBox.getSelectedItemText().equals("NONE");

        boolean noPensionSelected =
                pensionTypeListBox.getSelectedItemText().equals("NONE");

        if (noInsuranceSelected && noPensionSelected) {
            Window.alert("Please select either a valid insurance policy type or pension plan type");
            return false;
        }
        return true;
    }

    protected CustomerDTO createDTO() {

        CustomerDTO customerDTO = new CustomerDTO();

        customerDTO.setName(nameTextBox.getText());
        customerDTO.setAge(ageBox.getValue());

        customerDTO.setInsurancePolicyType(
                InsurancePolicyType.valueOf(insurancePolicyTypeListBox.getSelectedItemText())
        );
        customerDTO.setInsuranceCoverageAmount(insuranceCoverageAmount.getValue());
        customerDTO.setMonthlyInsurancePremium(monthlyInsurancePremiumAmount.getValue());

        customerDTO.setPensionPlanType(
                PensionPlanType.valueOf(pensionTypeListBox.getSelectedItemText())
        );
        customerDTO.setMonthlyPensionContribution(monthlyPensionContributionTextBox.getValue());
        customerDTO.setPensionForecast(pensionForecastBox.getValue());
        customerDTO.setRetirementAge(retirementAgeTextBox.getValue());

        customerDTO.setNomineeName(nomineeNameTextBox.getText());

        return customerDTO;
    }

    protected void populate(CustomerDTO result) {

        nameTextBox.setText(result.getName());
        ageBox.setValue(result.getAge());
        nomineeNameTextBox.setText(result.getNomineeName());

        if (result.getInsurancePolicyType() != null) {
            insurancePolicyTypeListBox.setSelectedIndex(result.getInsurancePolicyType().ordinal());
        }

        insuranceCoverageAmount.setValue(result.getInsuranceCoverageAmount());
        monthlyInsurancePremiumAmount.setValue(result.getMonthlyInsurancePremium());

        if (result.getPensionPlanType() != null) {
            pensionTypeListBox.setSelectedIndex(result.getPensionPlanType().ordinal());
        }

        monthlyPensionContributionTextBox.setValue(result.getMonthlyPensionContribution());
        retirementAgeTextBox.setValue(result.getRetirementAge());
        pensionForecastBox.setValue(result.getPensionForecast());

        monthlyInsurancePremiumAmount.setEnabled(false);
        pensionForecastBox.setEnabled(false);

        nameTextBox.setEnabled(false);
        ageBox.setEnabled(false);
        retirementAgeTextBox.setEnabled(false);

        if (result.getCustomerType() == null) {
            return;
        }

        switch (result.getCustomerType()) {

            case INSURANCE_ONLY:
                insurancePanel.setVisible(true);
                pensionPanel.setVisible(false);
                break;

            case PENSION_ONLY:
                insurancePanel.setVisible(false);
                pensionPanel.setVisible(true);
                break;

            case INSURANCE_AND_PENSION:
                insurancePanel.setVisible(true);
                pensionPanel.setVisible(true);
                break;
        }
    }

    private void buildCustomerPanel() {

        FlexTable table = new FlexTable();

        DisclosurePanel panel = new DisclosurePanel("Customer Details");

        table.setText(0, 0, "Name");
        table.setWidget(0, 1, nameTextBox);

        table.setText(1, 0, "Age");
        table.setWidget(1, 1, ageBox);

        table.setText(2, 0, "Nominee Name");
        table.setWidget(2, 1, nomineeNameTextBox);

        nameTextBox.setWidth("215px");
        ageBox.setWidth("215px");
        nomineeNameTextBox.setWidth("215px");


        table.getCellFormatter()
                .setWidth(0, 0, "220px");

        panel.setOpen(true);
        panel.setContent(table);


        root.add(panel);
    }

    private void buildInsurancePanel() {



        FlexTable table = new FlexTable();
        insurancePanel = new DisclosurePanel("Insurance Details");

        insurancePolicyTypeListBox.addItem("NONE");
        insurancePolicyTypeListBox.addItem("HEALTH");
        insurancePolicyTypeListBox.addItem("LIFE");
        insurancePolicyTypeListBox.addItem("AUTO");

        monthlyInsurancePremiumAmount.setEnabled(false);

        table.setText(0, 0, "Insurance Policy Type");
        table.setWidget(0, 1, insurancePolicyTypeListBox);

        table.setText(1, 0, "Insurance Coverage Amount");
        table.setWidget(1, 1, insuranceCoverageAmount);

        table.setText(2, 0, "Monthly Insurance Premium");
        table.setWidget(2, 1, monthlyInsurancePremiumAmount);

        VerticalPanel content = new VerticalPanel();
        content.setSpacing(10);
        content.add(table);
        content.add(premiumButton);

        insurancePanel.setOpen(true);
        insurancePanel.setContent(content);


        insurancePolicyTypeListBox.addChangeHandler(event -> {

            String currentType =
                    insurancePolicyTypeListBox.getSelectedItemText();

            // Ignore first selection from NONE
            if (!"NONE".equals(currentType)) {
                insuranceCoverageAmount.setValue(0.0);
                monthlyInsurancePremiumAmount.setValue(0.0);
            }

            previousInsuranceType = currentType;
        });


        root.add(insurancePanel);
    }

    private void buildPensionPanel() {



        FlexTable table = new FlexTable();
        pensionPanel = new DisclosurePanel("Pension Details");

        pensionTypeListBox.addItem("NONE");
        pensionTypeListBox.addItem("BASIC");
        pensionTypeListBox.addItem("GROWTH");
        pensionTypeListBox.addItem("RETIREMENT_PLUS");

        pensionForecastBox.setEnabled(false);

        table.setText(0, 0, "Pension Plan Type");
        table.setWidget(0, 1, pensionTypeListBox);

        table.setText(1, 0, "Monthly Pension Contribution");
        table.setWidget(1, 1, monthlyPensionContributionTextBox);

        table.setText(2, 0, "Retirement Age");
        table.setWidget(2, 1, retirementAgeTextBox);

        table.setText(3, 0, "Pension Forecast");
        table.setWidget(3, 1, pensionForecastBox);

        VerticalPanel content = new VerticalPanel();
        content.setSpacing(10);
        content.add(table);
        content.add(pensionForecastButton);

        pensionPanel.setOpen(true);
        pensionPanel.setContent(content);



        pensionTypeListBox.addChangeHandler(event -> {

            String currentType =
                    pensionTypeListBox.getSelectedItemText();

            // Ignore first selection from NONE
            if (!"NONE".equals(currentType)) {
                monthlyPensionContributionTextBox.setValue(0.0);
                pensionForecastBox.setValue(0.0);
            }

            previousInsuranceType = currentType;
        });

        root.add(pensionPanel);
    }



}
