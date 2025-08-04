import { AbstractControl, ValidationErrors } from "@angular/forms";

export class EmpIdValidators{
    static isEmpIdValid(control : AbstractControl) : null | ValidationErrors{

        let val = control.value as string 

        if(!val){
            return null
        }

        let regExpr = /^[A-Z]\d{3}$/

        let isValid = regExpr.test(val)

        if(isValid){
            return null 
        }else{
            return {
                invalidEmpID : `EmpID not Correct`
            }
        }
    }

}