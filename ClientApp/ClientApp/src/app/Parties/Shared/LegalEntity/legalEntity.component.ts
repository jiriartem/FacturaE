import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../../Namespace/nsFG';
import { NsGet } from '../../../Namespace/nsGet';

@Component({
  selector: 'legalEntity',
  templateUrl: './legalEntity.component.html'
})

export class LegalEntityComponent implements OnInit {      
  @Input() formGroupName: string;  
  @Input() partyPersonTypeCode:  string;
  @Input() parentParty_LegalEntity:  string;
  
  legalEntityFormGroup : FormGroup;

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get LE() {
    return LegalEntityComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    if (this.parentParty_LegalEntity == "BuyerParty_LegalEntity"){
      this.legalEntityFormGroup = NsGet.buyerLegalEntity as FormGroup;
    }
    else if (this.parentParty_LegalEntity == "SellerParty_LegalEntity"){
      this.legalEntityFormGroup = NsGet.sellerLegalEntity as FormGroup;
    }
  }    

}
