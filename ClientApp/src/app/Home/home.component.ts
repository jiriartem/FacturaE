import { HttpClient } from '@angular/common/http';
import { Component, Injectable, OnInit, ViewChild } from '@angular/core'; 
import { FormBuilder } from '@angular/forms';
import { NsFB } from '../Namespace/nsFB';
import { NewFacturaEComponent } from '../NewFacturaE/new-facturae.component';
import { PDFTableComponent } from '../PDFTable/PDFTable.component';

@Injectable({
  providedIn: 'root'
})

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})

export class HomeComponent implements OnInit {           

  constructor(        
      private _fb : FormBuilder,private _http: HttpClient) {          
  }

  get NsFB() {
    return NsFB;
  }  

  get NFEc() {
    return NewFacturaEComponent;
  }

  ngOnInit(): void {
    NsFB.createForm(this._fb);
    NsFB.invoiceFormGroup.valueChanges.subscribe(
      result => this.generatePDF()
    );
  }

  generatePDF(){
    let pdfT = new PDFTableComponent(this._http);
    pdfT.transformXML();
  }  
}
