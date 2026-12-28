import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../Namespace/nsFG';
import { NsGet } from '../Namespace/nsGet';

@Component({
  selector: 'addressInSpain',
  templateUrl: './addressInSpain.component.html'
})

export class AddressInSpainComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() addressInSpainByParent: string;
  @Input() i_caseAdministrativeCentres: number = 0;
  addressInSpainFormGroup: FormGroup;     

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get AISComponent() {
    return AddressInSpainComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    this.addressInSpainFormGroup = NsGet.addressInSpain(this.addressInSpainByParent, this.i_caseAdministrativeCentres);
  }    

}
