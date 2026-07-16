package com.ipms.pension.validator;

import com.imps.common.exception.ValidationException;

public class PensionValidator {
    public void validate(
            Double contribution,
            Integer retirementAge
    ){
        if(contribution == null){
            return;
        }
        if (contribution <=0){
            throw new ValidationException(
                    "Monthly contribution must be greater than zero"
            );
        }
        if(retirementAge == null){
            throw new ValidationException(
                    "Retirement age is mandatory"
            );
        }

        if(retirementAge <50 || retirementAge>70){
            throw new ValidationException("Retirement age must be between 50 to 70");
        }
    }
}
