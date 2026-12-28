import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';

@Component({
  selector: 'taxRate',
  templateUrl: './taxRate.component.html'
})

export class TaxRateComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() parentFormGroupName: string;
  @Input() taxByParent: string; 
  @Input() taxTypeCodeName : string;
  @Input() l_case: number;
  @Input() t_case: number;
  @Input() isDisabled: boolean;
  
  taxRateFormGroup: FormGroup;     

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get taxRateComponent() {
    return TaxRateComponent;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.taxRateFormGroup = NsGet.taxRate(this.taxByParent, this.parentFormGroupName, this.l_case, this.t_case);
  }

}