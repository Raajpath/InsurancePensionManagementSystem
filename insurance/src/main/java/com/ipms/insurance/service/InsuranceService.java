package com.ipms.insurance.service;

import com.imps.common.enums.InsurancePolicyType;
import com.ipms.insurance.util.PremiumUtil;
import com.ipms.insurance.validator.InsuranceValidator;

public class InsuranceService {
    private final PremiumUtil premiumUtil = new PremiumUtil();
    private final InsuranceValidator validator = new InsuranceValidator();

    public Double processInsurance(InsurancePolicyType insurancePolicyType, Integer age, Double insuranceCoverageAmount){
        validator.validate(
                insurancePolicyType,
                insuranceCoverageAmount
        );

        if (insurancePolicyType== null){
            return 0.0;
        }

        return premiumUtil.calculatePremium(
                insurancePolicyType,
                age,
                insuranceCoverageAmount
        );
    }
}
