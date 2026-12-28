import { ValidatorFn, AbstractControl, Validators, FormGroup } from '@angular/forms';

export class MyValidators {      

  static selectedValueNotAllowed(val : string[]) : ValidatorFn {
    return (control: AbstractControl) : {[key: string]: any} => {
      if (control.value && !(val.indexOf(control.value) > -1)) {
        return {
          selectedValueNotAllowed: val
        }
      }
      
      return null;
    }
  }

  static digits(control: AbstractControl): {[key: string]: any} {
    const value = control.value;
    if (!(/^\d+$/.test(value))) {
      return {
        digits: true
      }
    }
    
    return null;
  }
  
  static validateNIF(control: AbstractControl): {[key: string]: any} {
    var validChars = 'TRWAGMYFPDXBNJZSQVHLCKET';
    var nifRexp = /^[0-9]{8}[TRWAGMYFPDXBNJZSQVHLCKET]{1}$/i;
    var nieRexp = /^[XYZ]{1}[0-9]{7}[TRWAGMYFPDXBNJZSQVHLCKET]{1}$/i;

    if (control.value == null)
    {
      return {
        validateNIF: true
      }
    }

    var str = control.value.toString().toUpperCase();
  
    if (!nifRexp.test(str) && !nieRexp.test(str))
    {
      return {
        validateNIF: true
      }
    }
  
    var nie = str
      .replace(/^[X]/, '0')
      .replace(/^[Y]/, '1')
      .replace(/^[Z]/, '2');
  
    var letter = str.substr(-1);
    var charIndex = parseInt(nie.substr(0, 8)) % 23;
  
    if (validChars.charAt(charIndex) === letter) {
      return {
        validateNIF: true
      }
    }
  
    return {
      validateNIF: false
    }
  }

  static validatePostalCode(control: AbstractControl): {[key: string]: any} {    
    var cpRexp = /^(?:0[1-9]|[1-4]\d|5[0-2])\d{3}$/;

    if (control.value == null)
    {
      return {
        validatePostalCode: true
      }
    }

    var str = control.value.toString();
  
    if (cpRexp.test(str))
    {
      return {
        validatePostalCode: true
      }
    }
  
    return {
      validatePostalCode: false
    }
  }
}
