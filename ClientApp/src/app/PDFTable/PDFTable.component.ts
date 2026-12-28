import { HttpClient } from '@angular/common/http';
import { Component} from '@angular/core';
import * as converter from 'xml-js';
import { FN } from '../Calculator/FormatNumbers';
import { NsFB } from '../Namespace/nsFB';

@Component({
    template: ''
  })

export class PDFTableComponent {      
   http : HttpClient;
   xslSource= 'assets/XSL/facturaE_3.2.1.xsl';
   outputXml : any;  
  
  constructor(private _http: HttpClient) {
    this.http = _http;
  }

  get PDFTc() {
    return PDFTableComponent;
  }

  printToPdf(){
    let divPDF = document.querySelector('#pdfTable');    
    var win = window.open("", 'Imprimir PDF');
    win.document.body.innerHTML = divPDF.innerHTML;
    win.focus();
    win.print();
  }

  transformXML(){
    this.http.get(this.xslSource, {
      responseType: 'text'
   })
   .subscribe(data => {this.showXMLData(data)});
  }
  
  showXMLData(dataXsl : string){
    let dataParsedXsl = null;
    let dataParsedXml = null;
    let document_fragment = null;    

    const str = JSON.stringify(NsFB.invoiceFormGroup.value);    
    let outXml = FN.inXML(converter.json2xml(str, {compact: true,spaces: 4})); 
    
    // Secret sauce start. 
    let parser = new DOMParser();
    dataParsedXsl = parser.parseFromString(dataXsl, "application/xml");
    dataParsedXml = parser.parseFromString(outXml, "application/xml");
    // end of secret sauce.

    // code for IE
    if (/msie\s|trident\/|edge\//i.test(window.navigator.userAgent)){
      document_fragment = dataParsedXml.transformNode(dataParsedXsl);      
    }
    // code for Chrome, Firefox, Opera, etc.
    else if (document.implementation && document.implementation.createDocument){
      let xsltProcessor = new XSLTProcessor();
      try {
        xsltProcessor.importStylesheet(dataParsedXsl);
      }catch (error) {
        console.log('err=' + error);
      }
      
      document_fragment = xsltProcessor.transformToFragment(dataParsedXml, document);   
    }   

    const serializer = new XMLSerializer();
    if (document_fragment != null){
        this.outputXml = serializer.serializeToString(document_fragment.cloneNode(true));

      let divPDF = document.querySelector('#pdfTable');
      divPDF.innerHTML = "";
      divPDF.appendChild(document_fragment.cloneNode(true));      
    }     
  }
}
