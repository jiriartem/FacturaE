import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';

@Component({
  selector: 'taxableBase',
  templateUrl: './taxableBase.component.html'
})

export class TaxableBaseComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() parentFormGroupName: string;
  @Input() taxByParent: string; 
  @Input() taxTypeCodeName : string;
  @Input() l_case: number;
  @Input() t_case: number;
  @Input() isDisabled: boolean;
  
  taxableBaseFormGroup: FormGroup;     

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get taxablesBaseComponent() {
    return TaxableBaseComponent;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {    
    this.taxableBaseFormGroup = NsGet.taxableBase(this.taxByParent, this.parentFormGroupName, this.l_case, this.t_case);
  }

}