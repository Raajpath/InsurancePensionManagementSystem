package com.ipms.insurance.validator;

import com.imps.common.enums.InsurancePolicyType;
import com.imps.common.exception.ValidationException;

public class InsuranceValidator {
    public void validate(
            InsurancePolicyType policyType,
            Double coverageAmount
    ){
        if (policyType == null){
            return;
        }
        if(coverageAmount == null || coverageAmount <=0){
            throw new ValidationException("Insurance coverage must be greater than zero");
        }
    }
}
