import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';

@Component({
  selector: 'reasonCode',
  templateUrl: './reasonCode.component.html'
})

export class ReasonCodeComponent implements OnInit {      
  @Input() formGroupName: string;
  
  reasonCodeFormGroup: FormGroup;
  reasonCodeDescriptionFormGroup_text: any;

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get ttcComponent() {
    return ReasonCodeComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  copyDescription($event){
    NsGet.reasonCodeDescription.get("_text").patchValue($event.target.options[$event.target.options.selectedIndex].text);
  }

  ngOnInit(): void {
    this.reasonCodeFormGroup = NsGet.reasonCode as FormGroup;
  }

}