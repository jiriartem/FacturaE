import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';

@Component({
  selector: 'taxAmount',
  templateUrl: './taxAmount.component.html'
})

export class TaxAmountComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() parentFormGroupName: string;
  @Input() taxByParent: string; 
  @Input() taxTypeCodeName : string;
  @Input() l_case: number;
  @Input() t_case: number;
  @Input() isDisabled: boolean;
  
  taxAmountFormGroup: FormGroup;     

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get taxAmountComponent() {
    return TaxAmountComponent;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.taxAmountFormGroup = NsGet.taxAmount(this.taxByParent, this.parentFormGroupName, this.l_case, this.t_case);
  }

}