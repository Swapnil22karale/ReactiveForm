import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from '../../constant/validatorsPattern';
import { noSpaceBarValidators } from '../../validators/noSpace-validators';
import { EmpIdValidators } from '../../validators/empIdValidators';
import { COUNTRIES_META_DATA } from '../../constant/country';
import { AsyncEmailValidators } from '../../validators/asyncValidators';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.scss']
})
export class ReactiveFormComponent implements OnInit{

  reactiveForm ! : FormGroup;
  genderArr : string[] = ["Female", "Male" , "Others"];
  countriesArr = COUNTRIES_META_DATA
  feildTextType !: boolean


 ngOnInit(): void {
  this.createSignupForm()
  this.isAddresSameHandler()
  this.addressCheckbox()
  this.onPassword();
  this.onConfirmPassword()

 }


 createSignupForm(){
     this.reactiveForm = new FormGroup({
    userName : new FormControl(null, [
      Validators.required ,
      Validators.pattern(CustomRegex.username),
      Validators.minLength(6) ,
      Validators.maxLength(8) ,
      noSpaceBarValidators.noSpace
      ]),

    email : new FormControl(null,[
      Validators.required ,
      Validators.pattern(CustomRegex.email)
    ],[AsyncEmailValidators.isEmailExist]),

    empId : new FormControl(null , [
      Validators.required,
      EmpIdValidators.isEmpIdValid
    ]),

    gender : new FormControl(null),

    skills : new FormArray([
      new FormControl(null,[Validators.required]),
    ]),

    currentAddress : new FormGroup({
      country : new FormControl(null,[Validators.required]),
      state   : new FormControl(null,[Validators.required]),
      city    : new FormControl(null,[Validators.required]),
      zipcode : new FormControl(null,[Validators.required])
    }),

    permanantAddress : new FormGroup({
      country : new FormControl(null,[Validators.required]),
      state : new FormControl(null, [Validators.required]),
      city : new FormControl(null,[Validators.required]),
      zipcode : new FormControl(null,[Validators.required])
    }),

    isAddressSame : new FormControl({value : false, disabled : true}),

    dependents :new FormArray([
      new FormGroup({
        fullName : new FormControl(null,[Validators.required]),
        relationship : new FormControl(null,[Validators.required]),
        citizenship : new FormControl(null,[Validators.required]),
        isTravelWithYou : new FormControl(null,[Validators.required])
      })
    ]),

    password : new FormControl(null,[Validators.required, Validators.pattern(CustomRegex.password)]),

    confirmPassword : new FormControl({value:null, disabled:true} ,[Validators.required])

  })

  console.log(this.reactiveForm); 
  console.log(this.reactiveForm.value);
  }


  
  get f(){
      return this.reactiveForm.controls
    } 
    
  public get userName (){
    return this.reactiveForm.get('userName') as FormControl
  }

  get skillsArr(){
    return this.f['skills']as FormArray
   }

   get dependentsArr(){
    return this.f['dependents']as FormArray
   }

   addskill(){
    if(this.skillsArr.valid){
         /// create form control and push the skillsArr
    let formControlCreate =  new FormControl(null,[Validators.required])

    this.skillsArr.push(formControlCreate)
    }
   }

   onSkillRemove(i : number){
    this.skillsArr.removeAt(i)
   }


   toggleFeild(){
    this.feildTextType = ! this.feildTextType
   }
  

  onPassword(){
    this.f['password'].valueChanges
    .subscribe(val =>{
      console.log('is password is valid?', this.f['password'].valid);
      if(this.f['password'].valid){
        this.f['confirmPassword'].enable()
      }else{
        this.f['confirmPassword'].disable()
        this.f['confirmPassword'].reset();
      }
    })
  }

  onConfirmPassword(){
    this.f['confirmPassword'].valueChanges
      .subscribe( val =>{
        let passVal = this.f['password'].value

        if(val === passVal){
          this.f['confirmPassword'].setErrors(null)
        }else{
          this.f['confirmPassword'].setErrors({
            passMisMatchError : 'Confirm password and password are not match'
          })
        }
      })
  }

  addDependentGroup(){         
    /////////////////////////// addDepenedent group and formContol and push to the depenedents
    if(this.dependentsArr.valid){
        let dependentGroup =   new FormGroup({
        fullName : new FormControl(null,[Validators.required]),
        relationship : new FormControl(null,[Validators.required]),
        citizenship : new FormControl(null,[Validators.required]),
        isTravelWithYou : new FormControl(null,[Validators.required])
      })
      this.dependentsArr.push(dependentGroup)
    }
  }



  addressCheckbox(){
     this.f['currentAddress'].valueChanges
    .subscribe(res =>{

      // this.f['currentAddress'].valid ? this.f['isAddressSame'].enable() : this.f['isAddressSame'].disable()

      if(this.f['currentAddress'].valid){
        this.f['isAddressSame'].enable()
      }else{
        this.f['isAddressSame'].disable()
        this.f['isAddressSame'].reset()
      }
    })

  }

  isAddresSameHandler(){
    this.f['isAddressSame'].valueChanges
    .subscribe(val =>{
      // console.log(val);
      /// if value is true , patch the curreAddres data to PerAddres and disable

      /// else perAddres is reset and enable 
      if(val){
        let currAdres = this.f['currentAddress'].value
        this.f['permanantAddress'].patchValue(currAdres);
        this.f['permanantAddress'].disable()
      }else{
        this.f['permanantAddress'].reset()
        this.f['permanantAddress'].enable()
      }    
      
    })
  }

  
 
  onSignup(){
    console.log(this.reactiveForm);
  }
  

}
