import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';


@Component({
  selector: 'generalSurcharges',
  templateUrl: './generalSurcharges.component.html'
})

export class GeneralSurchargesComponent implements OnInit {          
  generalSurchargesFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {    
    this.generalSurchargesFormGroup = NsGet.invoiceGeneralSurcharges() as FormGroup;        
  }
}
