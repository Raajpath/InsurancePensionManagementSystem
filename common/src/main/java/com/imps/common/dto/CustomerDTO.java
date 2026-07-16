package com.imps.common.dto;

import com.imps.common.enums.CustomerType;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;

import java.io.Serializable;

public class CustomerDTO implements Serializable {

    private Long customerId;
    private String name;
    private Integer age;
    private InsurancePolicyType insurancePolicyType;
    private Double insuranceCoverageAmount;
    private Double monthlyInsurancePremium;
    private PensionPlanType pensionPlanType;
    private Double monthlyPensionContribution;
    private Integer retirementAge;
    private String nomineeName;
    private CustomerType customerType;
    private Double pensionForecast;


    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public InsurancePolicyType getInsurancePolicyType() {
        return insurancePolicyType;
    }

    public void setInsurancePolicyType(InsurancePolicyType insurancePolicyType) {
        this.insurancePolicyType = insurancePolicyType;
    }

    public Double getInsuranceCoverageAmount() {
        return insuranceCoverageAmount;
    }

    public void setInsuranceCoverageAmount(Double insuranceCoverageAmount) {
        this.insuranceCoverageAmount = insuranceCoverageAmount;
    }

    public Double getMonthlyInsurancePremium() {
        return monthlyInsurancePremium;
    }

    public void setMonthlyInsurancePremium(Double monthlyInsurancePremium) {
        this.monthlyInsurancePremium = monthlyInsurancePremium;
    }

    public PensionPlanType getPensionPlanType() {
        return pensionPlanType;
    }

    public void setPensionPlanType(PensionPlanType pensionPlanType) {
        this.pensionPlanType = pensionPlanType;
    }

    public Double getMonthlyPensionContribution() {
        return monthlyPensionContribution;
    }

    public void setMonthlyPensionContribution(Double monthlyPensionContribution) {
        this.monthlyPensionContribution = monthlyPensionContribution;
    }

    public Integer getRetirementAge() {
        return retirementAge;
    }

    public void setRetirementAge(Integer retirementAge) {
        this.retirementAge = retirementAge;
    }

    public String getNomineeName() {
        return nomineeName;
    }

    public void setNomineeName(String nomineeName) {
        this.nomineeName = nomineeName;
    }

    public CustomerType getCustomerType() {
        return customerType;
    }

    public void setCustomerType(CustomerType customerType) {
        this.customerType = customerType;
    }

    public Double getPensionForecast() {
        return pensionForecast;
    }

    public void setPensionForecast(Double pensionForecast) {
        this.pensionForecast = pensionForecast;
    }


}
