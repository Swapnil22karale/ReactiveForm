import { AbstractControl, ValidationErrors } from "@angular/forms";

export class noSpaceBarValidators{
    static noSpace(control:AbstractControl) : ValidationErrors | null {
        let val = control.value as string

        if(!val){
            return null
        }
        if( val.includes(" ")){
            return{
                noSpaceBar: 'No space allow'
            }
        }else{
            return null
        }
    }
}