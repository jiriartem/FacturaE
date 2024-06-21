import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../../../Namespace/nsFG';
import { NsGet } from '../../../../Namespace/nsGet';

@Component({
  selector: 'itemsOptional',
  templateUrl: './itemsOptional.component.html'
})

export class ItemsOptionalComponent implements OnInit {      
  @Input() formGroupName: string;

  @Input() l_case: number;

  transactionDate : any;
  deliveryNoteDate : Array<number>;

  itemsLineFormGroup : FormGroup;    

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    this.itemsLineFormGroup = NsGet.invoiceLine(this.l_case) as FormGroup;     
  }

}
