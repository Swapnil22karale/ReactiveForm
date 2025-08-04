import { AbstractControl, ValidationErrors } from "@angular/forms";
import { Observable } from "rxjs";

export class AsyncEmailValidators{
    static isEmailExist (control : AbstractControl) :Promise<ValidationErrors | null>|Observable<ValidationErrors | null> {
        
        let val = control.value as string

        const promise = new Promise<ValidationErrors | null>((resolve,reject)=>{
            setTimeout(() => {
                if(val === 'john@gmail.com'){
                    resolve({
                        emailIdExistError : ` The email id ${val} is already exist`
                    })
                }else{
                    resolve(null)
                }
            }, 1500);
        })
        return promise
    }

} 