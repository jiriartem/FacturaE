import { Component, ElementRef, ViewChild } from '@angular/core';
import * as converter from 'xml-js';
import { NewFacturaEComponent } from '../NewFacturaE/new-facturae.component';
import { TranslateService } from '@ngx-translate/core';
import { NsFB } from '../Namespace/nsFB';
import { FN } from '../Calculator/FormatNumbers';

@Component({
  selector: 'endExport',
  templateUrl: './endExport.component.html'
})

export class EndExportComponent {    
  constructor(private translate: TranslateService) {}
              
  static outputXml : any;  
  static submitted = false;

  get NFEc() {
    return NewFacturaEComponent;
  }
  
  EndExportXML(){
    NewFacturaEComponent.submitted = true;
    const str = JSON.stringify(NsFB.invoiceFormGroup.value);    
    let outXml = converter.json2xml(str, {compact: true,spaces: 4});

    //Add extra attributes from namespace
    EndExportComponent.outputXml = this.FormatAttributesXML(outXml);
    this.DownloadXML();
  }

  FormatAttributesXML(xml : string){    
    xml = xml.replace('<namespace>','<n:Facturae xmlns:ds="http://www.w3.org/2000/09/xmldsig#" xmlns:n="http://www.facturae.gob.es/formato/Versiones/Facturaev3_2_2.xml">');    
    xml = xml.replace('</namespace>','</n:Facturae>');
    xml = FN.inXML(xml);
    return xml;
  }

  DownloadXML(){
    let element = document.createElement('a');
    let blob = new Blob([EndExportComponent.outputXml], {
      type: 'text/xml'
    });
    let url = URL.createObjectURL(blob);
    element.href = url;
    element.setAttribute('download', this.translate.instant('Factura') + '.xml');
    document.body.appendChild(element); 
    element.click();
  }
}
