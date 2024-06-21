import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';


@Component({
  selector: 'generalDiscounts',
  templateUrl: './generalDiscounts.component.html'
})

export class GeneralDiscountsComponent implements OnInit {          
  generalDiscountsFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {    
    this.generalDiscountsFormGroup = NsGet.invoiceGeneralDiscounts() as FormGroup;        
  }
}
