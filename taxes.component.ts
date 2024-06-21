import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../../Namespace/nsFG';
import { NsGet } from '../../../Namespace/nsGet';

@Component({
  selector: 'taxes',
  templateUrl: './taxes.component.html'
})

export class TaxesComponent implements OnInit {      
  @Input() formGroupNameTaxesOutputs: string;  
  @Input() formGroupNameTaxesWithheld: string;

  taxesOutputsFormGroup: FormGroup;
  taxesWithheldFormGroup: FormGroup;  

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.taxesOutputsFormGroup = NsGet.invoiceTaxesFormGroup(this.formGroupNameTaxesOutputs) as FormGroup;
    this.taxesWithheldFormGroup = NsGet.invoiceTaxesFormGroup(this.formGroupNameTaxesWithheld) as FormGroup;
  }
}
