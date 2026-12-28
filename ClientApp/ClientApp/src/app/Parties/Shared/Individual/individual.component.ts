import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../../Namespace/nsFG';
import { NsGet } from '../../../Namespace/nsGet';

@Component({
  selector: 'individual',
  templateUrl: './individual.component.html'
})

export class IndividualComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() partyPersonTypeCode: string;
  @Input() parentParty_Individual:  string;
  
  individualFormGroup : FormGroup;

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get I() {
    return IndividualComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    this.individualFormGroup = NsGet.individual as FormGroup;
  }    

}
