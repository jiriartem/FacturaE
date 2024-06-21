import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';


@Component({
  selector: 'paymentsOnAccount',
  templateUrl: './paymentsOnAccount.component.html'
})

export class PaymentsOnAccountComponent implements OnInit {          
  paymentsOnAccountFormGroup : FormGroup;
  paymentOnAccountDate : any;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {    
    this.paymentsOnAccountFormGroup = NsGet.invoicePaymentsOnAccount() as FormGroup;        
  }
}
