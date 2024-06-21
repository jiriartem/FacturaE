import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';


@Component({
  selector: 'reimbursableExpenses',
  templateUrl: './reimbursableExpenses.component.html'
})

export class ReimbursableExpensesComponent implements OnInit {          
  reimbursableExpensesFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {    
    this.reimbursableExpensesFormGroup = NsGet.invoiceReimbursableExpenses() as FormGroup;        
  }
}
