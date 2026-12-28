import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../Namespace/nsFG';
import { NsGet } from '../../Namespace/nsGet';

@Component({
  selector: 'sellerParty',
  templateUrl: './sellerParty.component.html'
})

export class SellerPartyComponent implements OnInit {      
  @Input() formGroupName: string;
  
  personTypeCode:any;

  sellerPartyFormGroup : FormGroup;

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get SP() {
    return SellerPartyComponent;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.personTypeCode = "F";
    this.sellerPartyFormGroup = NsGet.sellerParty as FormGroup;
  }    

}
