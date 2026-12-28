import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';

@Component({
  selector: 'tax',
  templateUrl: './tax.component.html'
})

export class TaxComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() l: number;
  @Input() t: number;
  @Input() isDisabled: boolean;

  taxFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.taxFormGroup = NsGet.invoiceTaxesFormGroup(this.formGroupName) as FormGroup;
  }
}
