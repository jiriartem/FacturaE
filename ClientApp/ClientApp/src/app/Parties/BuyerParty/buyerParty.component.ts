import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../Namespace/nsFG';
import { NsGet } from '../../Namespace/nsGet';

@Component({
  selector: 'buyerParty',
  templateUrl: './buyerParty.component.html'
})

export class BuyerPartyComponent implements OnInit {
  [x: string]: any;      
  @Input() formGroupName: string;

  personTypeCode:any;

  residenceTypeCode : any;  
  roleTypeCode : any;
  centreDescription : any;
  
  buyerPartyFormGroup : FormGroup;

  get Nsfg() {
    return Nsfg;
  }

  get BP() {
    return BuyerPartyComponent;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.buyerPartyFormGroup = NsGet.buyerParty as FormGroup;    
  }    

}
