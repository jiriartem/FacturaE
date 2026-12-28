import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../../Namespace/nsFG';
import { NsGet } from '../../../Namespace/nsGet';

@Component({
  selector: 'invoiceHeader',
  templateUrl: './invoiceHeader.component.html'
})

export class InvoiceHeaderComponent implements OnInit {      
  @Input() formGroupName: string;

  invoiceClassSelected : any;

  invoiceHeaderFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.invoiceHeaderFormGroup = NsGet.invoiceHeader as FormGroup;
  }

}
