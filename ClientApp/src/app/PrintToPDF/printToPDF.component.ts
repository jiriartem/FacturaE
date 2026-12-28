import { HttpClient } from '@angular/common/http';
import { Component} from '@angular/core';
import { PDFTableComponent } from '../PDFTable/PDFTable.component';

@Component({
  selector: 'printToPDF',
  templateUrl: './printToPDF.component.html'
})

export class PrintToPDFComponent {
  static http: HttpClient;     
  
  constructor(private _http: HttpClient) {
    PrintToPDFComponent.http = _http;
  }  
      
  get PtPDFc() {    
    return  PrintToPDFComponent;
  }

  get PDFTc() {
    return new PDFTableComponent(this.PtPDFc.http);
  }

  printToPdf(){
    let divPDF = document.querySelector('#pdfTable');    
    var win = window.open("", 'Imprimir PDF');    
    win.document.body.innerHTML = divPDF.innerHTML;
    win.focus();
    win.print();
  }
  
}
