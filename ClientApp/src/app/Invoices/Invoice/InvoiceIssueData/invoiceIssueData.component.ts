import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../../Namespace/nsFG';
import { NsGet } from '../../../Namespace/nsGet';

@Component({
  selector: 'invoiceIssueData',
  templateUrl: './invoiceIssueData.component.html'
})

export class InvoiceIssueDataComponent implements OnInit {      
  @Input() formGroupName: string;

  issueDate : any;
  operationDate  : any;
  invoicingPeriodStartDate  : any;
  invoicingPeriodEndDate  : any;

  invoiceIssueDataFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.invoiceIssueDataFormGroup = NsGet.invoiceIssueData as FormGroup;
  }

}
