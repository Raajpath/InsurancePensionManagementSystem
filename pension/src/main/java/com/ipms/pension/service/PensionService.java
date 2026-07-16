package com.ipms.pension.service;

import com.imps.common.enums.PensionPlanType;
import com.imps.persistence.entity.Customer;
import com.ipms.pension.util.PensionForecastUtil;
import com.ipms.pension.validator.PensionValidator;

import java.math.BigDecimal;

public class PensionService {
    private final PensionValidator pensionValidator = new PensionValidator();
    private  final PensionForecastUtil pensionForecastUtil = new PensionForecastUtil();

    public Double processPension( PensionPlanType pensionPlanType,
                                Double monthlyPensionContribution,
                                Integer age,
                                Integer retirementAge
                               )
    {
            if(pensionPlanType == null){
                return 0.0;
            }
            pensionValidator.validate(monthlyPensionContribution,retirementAge);

         return pensionForecastUtil.calculateForecast(
                 monthlyPensionContribution,
                 age,
                 retirementAge
        );
    }

}
