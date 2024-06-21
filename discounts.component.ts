import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';


@Component({
  selector: 'discounts',
  templateUrl: './discounts.component.html'
})

export class DiscountsComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() l_case: number;
  @Input() taxType: string;

  discountsFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {    
    this.discountsFormGroup = NsGet.invoiceLineDiscounts(this.l_case) as FormGroup;        
  }
}
