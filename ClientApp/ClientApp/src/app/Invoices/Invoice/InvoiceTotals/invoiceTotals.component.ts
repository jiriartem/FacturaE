import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { PDFTableComponent } from 'src/app/PDFTable/PDFTable.component';
import { Nsfg } from '../../../Namespace/nsFG';
import { NsGet } from '../../../Namespace/nsGet';
import { NsGetVal } from '../../../Namespace/nsGetValues';

@Component({
  selector: 'invoiceTotals',
  templateUrl: './invoiceTotals.component.html'
})

export class InvoiceTotalsComponent implements OnInit {      
  @Input() formGroupName: string;
  
  invoiceTotalsFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }  

  get NsGetVal() {
    return NsGetVal;
  }
  ngOnInit(): void {
    this.invoiceTotalsFormGroup = NsGet.invoiceTotals as FormGroup;
  }

}
