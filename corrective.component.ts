import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../../../Namespace/nsFG';
import { NsGet } from '../../../../Namespace/nsGet';

@Component({
  selector: 'corrective',
  templateUrl: './corrective.component.html'
})

export class CorrectiveComponent implements OnInit {      
  @Input() formGroupName: string;

  correctiveFormGroup : FormGroup;

  constructor() {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }

  ngOnInit(): void {
    this.correctiveFormGroup = NsGet.corrective as FormGroup;
  }

}
