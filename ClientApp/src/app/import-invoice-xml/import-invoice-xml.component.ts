import { Component } from '@angular/core';

@Component({
  selector: 'app-import-invoice-xml-component',
  templateUrl: './import-invoice-xml.component.html'
})

export class ImportInvoiceXMLComponent {
  public invoiceName = "FacturaE_01.xml";

  public importXML() {
    //Load XML FILE
  }
}
