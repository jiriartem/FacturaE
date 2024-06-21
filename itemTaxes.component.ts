import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';


@Component({
  selector: 'itemTaxes',
  templateUrl: './itemTaxes.component.html'
})

export class ItemTaxesComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() l_case: number;
  @Input() taxType: string;

  taxesFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {    
    this.taxesFormGroup = NsGet.invoiceLineTaxes(this.l_case,this.formGroupName) as FormGroup;        
  }
}
