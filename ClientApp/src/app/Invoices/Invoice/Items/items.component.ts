import { Component, ElementRef, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from '../../../Namespace/nsFG';
import { NsGet } from '../../../Namespace/nsGet';

@Component({
  selector: 'items',
  templateUrl: './items.component.html'
})

export class ItemsComponent implements OnInit {      
  @Input() formGroupName: string;

  transactionDate : any;
  deliveryNoteDate : Array<number>;

  itemsFormGroup : FormGroup;    

  constructor(private elementRef: ElementRef) {}

  get Nsfg() {
    return Nsfg;
  }

  get NsGet() {
    return NsGet;
  }  

  ngOnInit(): void {
    this.itemsFormGroup = NsGet.items as FormGroup;
  }

  ngAfterViewInit() {
    //Scroll when line added
    if (NsGet.invoiceLines.length < 1){
      return;
    }

    var elem = document.getElementById("lineRow" + (NsGet.invoiceLines.length - 1));
    if(elem) {            
      elem.scrollIntoView();
    }
   }
}
