import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';


@Component({
  selector: 'charges',
  templateUrl: './charges.component.html'
})

export class ChargesComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() l_case: number;
  @Input() taxType: string;

  chargesFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {    
    this.chargesFormGroup = NsGet.invoiceLineCharges(this.l_case) as FormGroup;        
  }
}
