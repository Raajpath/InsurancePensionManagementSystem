package com.ipms.pension.util;

public class PensionForecastUtil {

    public double calculateForecast(
            double monthlyContribution,
            int currentAge,
            int retirementAge) {
        double annualRate = 0.08;
        double monthlyRate = annualRate/12;
        int months = (retirementAge-currentAge)*12;

        if(months<=0){
            return 0;
        }
        double futureValue =
                monthlyContribution*
                        ((Math.pow(1+monthlyRate,months)-1)
                        /monthlyRate)
                        * (1+monthlyRate);

        return Math.round(futureValue * 100.0)/100.0;
    }


}
