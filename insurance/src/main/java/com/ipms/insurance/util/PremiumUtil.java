package com.ipms.insurance.util;

import com.imps.common.enums.InsurancePolicyType;

public class PremiumUtil {

    public PremiumUtil(){

    }

    public double calculatePremium(
            InsurancePolicyType policyType,
            int age,
            double coverageAmount
    ){
        double rate;
        switch (policyType){
            case HEALTH:
                rate = 0.04;
                break;
            case LIFE:
                rate = 0.05;
                break;
            case AUTO:
                rate = 0.03;
                break;
            default:
                rate = 0.04;
        }
        if(age>45){
            rate += 0.02;
        } else if (age>30) {
            rate +=0.01;
        }
        return (coverageAmount * rate) /12;
    }

}
