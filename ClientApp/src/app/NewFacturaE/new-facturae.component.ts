import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from  '@angular/common/http'; 
import { Nsfg } from '../Namespace/nsFG';
import * as converter from 'xml-js';
import { FormBuilder } from '@angular/forms';
import { PDFTableComponent } from '../PDFTable/PDFTable.component';
import { FileHeaderComponent } from '../FileHeader/fileHeader.component';
import { NsFB } from '../Namespace/nsFB';
import {ActivatedRoute, Router} from '@angular/router';
import { FN } from '../Calculator/FormatNumbers';
import { Loads } from './loads';

@Component({
  selector: 'newFacturaE',
  templateUrl: './new-facturae.component.html'
})

export class NewFacturaEComponent implements OnInit {  
  
  static fb: FormBuilder;
  static http : HttpClient;
  static invoiceName : string;
  static xmlDefaultInvoice = 'assets/XML/NuevaFacturaE.xml';             
  static inputXml : any;
  static submitted = false;
  confirmNew = false;
  uploading = "";

  constructor(private _http: HttpClient, private _fb : FormBuilder, private router: Router, private route: ActivatedRoute)
  {
    NewFacturaEComponent.http = _http;
    NewFacturaEComponent.fb = _fb;
  }

  @ViewChild('inputFile') myInputVariable: ElementRef;
  @ViewChild('pdfTable') static pdfTable: ElementRef;

  get NFEc() {
    return NewFacturaEComponent;
  }

  get fileHeaderComponent() {
    return FileHeaderComponent;
  } 

  newNoConfirmed(){ 
    this.confirmNew = true;
    console.log('uploading');    
  }

  cancelNewInvoice(){ 
    this.confirmNew = false;
    this.uploading = "";
  }

  newInvoice() {    
    //Reset Confirm button
    this.confirmNew = false;
    this.uploading = "60";
    //Load default data      
    NewFacturaEComponent.http.get(NewFacturaEComponent.xmlDefaultInvoice, {
      responseType: 'text'
   })
   .subscribe(data => {this.newInvoiceData(data)});
  }

  newInvoiceData(data : string) {
    try {      
      NewFacturaEComponent.submitted = false;
      Nsfg.removeAllInvoiceLines();
      Nsfg.removeAllGeneralDiscounts();
      Nsfg.removeAllReimbursableExpenses();
      NsFB.invoiceFormGroup.reset();
      NewFacturaEComponent.invoiceName = 'FacturaE Nueva.xml';
      this.myInputVariable.nativeElement.value = '';
      let divPDF = document.querySelector('#pdfTable');
      divPDF.innerHTML = '';
    } catch (e){
      console.log('Error1 en newInvoiceData: ' + e);
    }

    try{
      if (data != null && data != '' && this.reLoadIfUncompletLoad(data)){        
        this.loadFromXML(data);        
      }
    } catch (e){
      console.log('Error2 en newInvoiceData: ' + e);
    }
  }

  reLoadIfUncompletLoad(xml:string): boolean{
    var elementExists = document.getElementById("invoiceFormGroupId");
    if (elementExists == null){      
      location.reload();            
      return false;
    } else{      
      return true;
    }
  }

  loadFromXML(xml : string){
    if (!this.reLoadIfUncompletLoad(xml)){
      return;
    }
    this.uploading = "50";

    xml = FN.fromXML(this.formatFacturaEFormXML(xml));
    let jsonResult = converter.xml2json(xml, {compact: true, spaces: 2});    
    let JSONData = JSON.parse(jsonResult);
    
    if (NsFB.invoiceFormGroup == undefined){
      NsFB.createForm(this._fb);      
    }

    try {
      NsFB.invoiceFormGroup.patchValue(JSONData);    
    } catch (e){
      console.log('FacturaE. Error controlado en loadFromXML patchValue: ' + e); 
    }
              
    Loads.loadLines(JSONData);
    Loads.loadAdministrativeCentres(JSONData);
    Loads.loadTaxesAllTypes(JSONData);
    Loads.loadGeneralDiscounts(JSONData);
    Loads.loadGeneralSurcharges(JSONData);
    Loads.loadReimbursableExpenses(JSONData);
    Nsfg.onLoadTotals();

    console.log('uploaded');
    this.uploading = "";
  }

  formatFacturaEFormXML(xml : string){
    //One word namespace needed on Form Load
    xml = xml.replace('namespace:Facturae','namespace');
    xml = xml.replace('n:Facturae','namespace');
    xml = xml.replace('fe:Facturae','namespace');

    xml = xml.replace('/namespace:Facturae','/namespace');
    xml = xml.replace('/n:Facturae','/namespace');
    xml = xml.replace('/fe:Facturae','/namespace');

    //Remove extra attributes from namespace
    xml = xml.replace('xmlns:namespace="http://www.facturae.es/Facturae/2007/v3.0/Facturae"','');
    xml = xml.replace('xmlns:namespace2="http://uri.etsi.org/01903/v1.2.2#"','');
    xml = xml.replace('xmlns:namespace3="http://www.w3.org/2000/09/xmldsig#"','');
    xml = xml.replace('xmlns:ds="http://www.w3.org/2000/09/xmldsig#"','');
    xml = xml.replace('xmlns:n="http://www.facturae.gob.es/formato/Versiones/Facturaev3_2_2.xml"',''); 
    xml = xml.replace('xmlns:fe="http://www.facturae.es/Facturae/2014/v3.2.1/Facturae"','');
    xml = xml.replace('xmlns:fe="http://www.facturae.es/Facturae/2007/v3.1/Facturae"','');
    xml = xml.replace('xmlns:ds="http://www.w3.org/2000/09/xmldsig#"','');    

    return xml;
  }

  selectFile(event : any){
    this.uploading = "50";
    const reader = new FileReader();
    reader.onload = (e: any) => {
      let xml = e.target.result;
      NewFacturaEComponent.inputXml = xml;     
      this.loadFromXML(xml);            
    }
       	    
    reader.readAsText(event.target.files[0])
    
    if (event != undefined){
      NewFacturaEComponent.submitted = false;
      NewFacturaEComponent.invoiceName = event.target.files[0].name;
      this.confirmNew = false;      
    }

    let pdfT = new PDFTableComponent(this._http);
    pdfT.transformXML();
  }  

  ngOnInit(): void {
    this.confirmNew = false;
    this.newInvoice();
  }
  
}
