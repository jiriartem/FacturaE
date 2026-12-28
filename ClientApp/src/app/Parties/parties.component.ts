import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../Namespace/nsFG';
import { NsGet } from '../Namespace/nsGet';

@Component({
  selector: 'parties',
  templateUrl: './parties.component.html'
})

export class PartiesComponent implements OnInit {      
  @Input() formGroupName: string;
  
  partiesFormGroup : FormGroup;

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get P() {
    return PartiesComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    this.partiesFormGroup = NsGet.parties as FormGroup;
  }    

}
