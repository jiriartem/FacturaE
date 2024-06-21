import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';

@Component({
  selector: 'correctionMethod',
  templateUrl: './correctionMethod.component.html'
})

export class CorrectionMethodComponent implements OnInit {      
  @Input() formGroupName: string;
  
  correctionMethodFormGroup: FormGroup;
  correctionMethodDescriptionFormGroup_text: any;

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get ttcComponent() {
    return CorrectionMethodComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  copyDescription($event){
    NsGet.correctionMethodDescription.get("_text").patchValue($event.target.options[$event.target.options.selectedIndex].text);
  }

  ngOnInit(): void {
    this.correctionMethodFormGroup = NsGet.correctionMethod as FormGroup;
  }

}