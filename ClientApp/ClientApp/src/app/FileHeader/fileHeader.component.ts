import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { NsGet } from '../Namespace/nsGet';

@Component({
  selector: 'fileHeader',
  templateUrl: './fileHeader.component.html'
})

export class FileHeaderComponent implements OnInit {  
       
  @Input() formGroupName: string;

  modality : any;
  
  invoiceIssuerType : any;
  residenceTypeCode : any;
  sellerPartyPersonTypeCode: any;
  roleTypeCode : any;
  issueDate : any;
  transactionDate : any; 
  
  fileHeaderFormGroup : FormGroup; 

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    this.fileHeaderFormGroup = NsGet.fileHeader as FormGroup;
  }

}
