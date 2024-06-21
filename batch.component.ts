import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { NsGet } from '../../Namespace/nsGet';

@Component({
  selector: 'batch',
  templateUrl: './batch.component.html'
})

export class BatchComponent implements OnInit {  
       
  @Input() formGroupName: string;
  @Input() modality: string;
  
  batchFormGroup : FormGroup; 

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    this.batchFormGroup = NsGet.batch as FormGroup;
  }    

}
