package com.imps.persistence.entity;

import com.imps.common.enums.CustomerType;
import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.enums.PensionPlanType;
import jakarta.persistence.*;


import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "CUSTOMER")
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(
        name = "CUSTOMER_TYPE",
        discriminatorType = DiscriminatorType.STRING
)
public abstract class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long customerId;




    @Column(name = "CUSTOMER_TYPE", insertable = false, updatable = false)
    @Enumerated(EnumType.STRING)
    private CustomerType customerType;


    private String name;
    private Integer age;

    @Enumerated(EnumType.STRING)
    private InsurancePolicyType insurancePolicyType;

    @Column(precision = 15, scale = 2)
    private BigDecimal insuranceCoverageAmount;

    @Column(precision = 15, scale = 2)
    private BigDecimal monthlyInsurancePremium;

    @Enumerated(EnumType.STRING)
    private PensionPlanType pensionPlanType;

    @Column(precision = 15, scale = 2)
    private BigDecimal monthlyPensionContribution;

    private Integer retirementAge;
    private String nomineeName;



    private BigDecimal pensionForecast;
    private LocalDateTime createdOn;
    private LocalDateTime updatedOn;

    @PrePersist
    protected void prePersist(){
        createdOn = LocalDateTime.now();
        updatedOn = LocalDateTime.now();
    }

    @PreUpdate
    protected void preUpdate(){
        updatedOn = LocalDateTime.now();
    }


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

    public BigDecimal getInsuranceCoverageAmount() {
        return insuranceCoverageAmount;
    }

    public void setInsuranceCoverageAmount(BigDecimal insuranceCoverageAmount) {
        this.insuranceCoverageAmount = insuranceCoverageAmount;
    }

    public BigDecimal getMonthlyInsurancePremium() {
        return monthlyInsurancePremium;
    }

    public void setMonthlyInsurancePremium(BigDecimal monthlyInsurancePremium) {
        this.monthlyInsurancePremium = monthlyInsurancePremium;
    }

    public PensionPlanType getPensionPlanType() {
        return pensionPlanType;
    }

    public void setPensionPlanType(PensionPlanType pensionPlanType) {
        this.pensionPlanType = pensionPlanType;
    }

    public BigDecimal getMonthlyPensionContribution() {
        return monthlyPensionContribution;
    }

    public void setMonthlyPensionContribution(BigDecimal monthlyPensionContribution) {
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

    public LocalDateTime getCreatedOn() {
        return createdOn;
    }

    public void setCreatedOn(LocalDateTime createdOn) {
        this.createdOn = createdOn;
    }

    public LocalDateTime getUpdatedOn() {
        return updatedOn;
    }

    public void setUpdatedOn(LocalDateTime updatedOn) {
        this.updatedOn = updatedOn;
    }

    public BigDecimal getPensionForecast() {
        return pensionForecast;
    }

    public void setPensionForecast(BigDecimal pensionForecast) {
        this.pensionForecast = pensionForecast;
    }

    public CustomerType getCustomerType() {
        return customerType;
    }

    public void setCustomerType(CustomerType customerType) {
        this.customerType = customerType;
    }

}
