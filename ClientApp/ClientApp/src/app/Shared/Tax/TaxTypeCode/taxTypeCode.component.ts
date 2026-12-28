import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';

@Component({
  selector: 'taxTypeCode',
  templateUrl: './taxTypeCode.component.html'
})

export class TaxTypeCodeComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() parentFormGroupName: string;
  @Input() taxByParent: string; 
  @Input() l_case: number;
  @Input() t_case: number;
  @Input() isDisabled: boolean;
  
  taxTypeCodeFormGroup: FormGroup;
  isTaxOutput : boolean;

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get ttcComponent() {
    return TaxTypeCodeComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    if (this.parentFormGroupName == 'TaxesOutputs'){
      this.isTaxOutput = true;
    }
    else if (this.parentFormGroupName == 'TaxesWithheld'){
      this.isTaxOutput = false;
    }
    this.taxTypeCodeFormGroup = NsGet.taxTypeCode(this.taxByParent, this.parentFormGroupName, this.l_case, this.t_case);
  }

}