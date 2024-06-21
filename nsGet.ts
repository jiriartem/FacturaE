import { FormArray, FormGroup} from "@angular/forms";
import { NsFB } from "./nsFB";

//NsGet: FacturaE Namespace Gets (Abbreviations)
export class NsGet {  
  
  static addressInSpain(addressInSpainByParent: string, i?: number): FormGroup {
    switch(addressInSpainByParent) { 
      case "SellerParty_LegalEntity": { 
        return NsGet.sellerParty.get('LegalEntity').get('AddressInSpain') as FormGroup;
      } 
      case "SellerParty_Individual": { 
        return NsGet.sellerParty.get('Individual').get('AddressInSpain') as FormGroup; 
      }
      case "BuyerParty_AdministrativeCentres_AdministrativeCentre": {
        return (NsGet.buyerParty.get('AdministrativeCentres').get('AdministrativeCentre') as FormGroup).controls[i].get('AddressInSpain') as FormGroup;
      }
      case "BuyerParty_LegalEntity": { 
        return NsGet.buyerParty.get('LegalEntity').get('AddressInSpain') as FormGroup;
      }
      default: { 
         break;
      }
    }
  }
  
  static get Invoices_InvoiceTaxesOutputs() : FormArray {
    if (NsGet.invoiceTaxesFormGroup('TaxesOutputs') == null){
      return null;
    }
    return NsGet.invoiceTaxesFormGroup('TaxesOutputs').get('Tax') as FormArray;    
  }

  static get Invoices_InvoiceTaxesWithheld() : FormArray {
    if (NsGet.invoiceTaxesFormGroup('TaxesOutputs') == null){
      return null;
    }
    return NsGet.invoiceTaxesFormGroup('TaxesWithheld').get('Tax') as FormArray;    
  }

  static Invoices_InvoiceTaxes(formGroupName : string) : FormArray {
    return NsGet.invoiceTaxesFormGroup(formGroupName).get('Tax') as FormArray;    
  }  

  static taxes(taxByParent: string, formGroupName : string, l?: number): FormArray {
    switch(taxByParent) { 
      case "Invoices_Invoice": {         
        return NsGet.invoice.get(formGroupName).get('Tax') as FormArray;              
      }
      case "Invoice_InvoiceLine": {        
        return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax') as FormArray; 
      }      
      default: { 
        break;
      } 
    }
  }

  static taxesFormGroup(taxesByParent: string, formGroupName :string, l?: number, t?: number): FormGroup {
    switch(taxesByParent) { 
      case "Invoices_Invoice": {
        return NsGet.taxes(taxesByParent, formGroupName, l)['controls'][t] as FormGroup;
      }
      case "Invoice_InvoiceLine": {        
        return NsGet.taxes(taxesByParent, formGroupName, l)['controls'][t] as FormGroup;
      }      
      default: {
        break;
      } 
    }
  }  

  static taxableBase(taxesByParent: string, formGroupName :string, l?: number, t?: number): FormGroup {
    switch(taxesByParent) { 
      case "Invoices_Invoice": {         
        return NsGet.invoice.get(formGroupName).get('Tax')['controls'][t].get('TaxableBase') as FormGroup;          
      }
      case "Invoice_InvoiceLine": {        
        return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax')['controls'][t].get('TaxableBase') as FormGroup;
      }      
      default: { 
        break;
      } 
    }
  }

  static taxAmount(taxesByParent: string, formGroupName :string, l?: number, t?: number): FormGroup {
    switch(taxesByParent) { 
      case "Invoices_Invoice": {         
        return NsGet.invoice.get(formGroupName).get('Tax')['controls'][t].get('TaxAmount') as FormGroup;          
      }
      case "Invoice_InvoiceLine": {        
        return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax')['controls'][t].get('TaxAmount') as FormGroup;
      }      
      default: {
        break;
      }
    }
  }

  static taxRate(taxesByParent: string, formGroupName :string, l?: number, t?: number): FormGroup {
    switch(taxesByParent) { 
      case "Invoices_Invoice": {         
        return NsGet.invoice.get(formGroupName).get('Tax')['controls'][t].get('TaxRate') as FormGroup;          
      }
      case "Invoice_InvoiceLine": {        
        return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax')['controls'][t].get('TaxRate') as FormGroup;
      }      
      default: { 
        break;
      } 
    }
  }  

  static taxTypeCode(taxessByParent: string, formGroupName :string, l?: number, t?: number): FormGroup {
    switch(taxessByParent) { 
      case "Invoices_Invoice": {         
        return NsGet.invoice.get(formGroupName).get('Tax')['controls'][t].get('TaxTypeCode') as FormGroup;          
      }
      case "Invoice_InvoiceLine": {        
        return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax')['controls'][t].get('TaxTypeCode') as FormGroup;
      }
      default: { 
        break;
      } 
    }
  }   
  
  static get namespace() : FormGroup {
    return NsFB.invoiceFormGroup.get('namespace') as FormGroup;
  }
  
  static get fileHeader() {
    return NsGet.namespace.get('FileHeader');
  }

  static get schemaVersion_text() {
    return NsGet.fileHeader.get('SchemaVersion._text');
  }
  
  static get modality_text() {
    return NsGet.fileHeader.get('Modality._text');
  }

  static get invoiceIssuerType_text() {
    return NsGet.fileHeader.get('InvoiceIssuerType._text');
  }

  static get invoicesCount_text() {
    return NsGet.fileHeader.get('Batch').get('InvoicesCount._text');
  }

  static get parties() {
    return NsGet.namespace.get('Parties');
  }

  static get buyerParty() {
    return NsGet.parties.get('BuyerParty');
  }

  static get sellerParty() {
    return NsGet.parties.get('SellerParty');
  }

  static get buyerPartyTaxIdentification() {
    return NsGet.buyerParty.get('TaxIdentification');
  }

  static get sellerPartyTaxIdentification() {
    return NsGet.sellerParty.get('TaxIdentification');
  }

  static get buyerPartyPersonTypeCode_text() {
    return NsGet.buyerPartyTaxIdentification.get('PersonTypeCode._text');
  }

  static get sellerPartyPersonTypeCode_text() {
    return NsGet.sellerPartyTaxIdentification.get('PersonTypeCode._text');
  }
  
  static get residenceTypeCode_text() {
    return NsGet.sellerPartyTaxIdentification.get('ResidenceTypeCode._text');
  }

  static get sellerTaxIdentificationNumber_text() {
    return NsGet.sellerPartyTaxIdentification.get('TaxIdentificationNumber._text');
  }

  static get buyerTaxIdentificationNumber_text() {
    return NsGet.buyerPartyTaxIdentification.get('TaxIdentificationNumber._text');
  }

  static get sellerLegalEntityPostalCode_text() {
    return NsGet.sellerParty.get('LegalEntity').get('AddressInSpain').get('PostCode._text');
  }

  static get sellerIndividualPostalCode_text() {
    return NsGet.sellerParty.get('Individual').get('AddressInSpain').get('PostCode._text');
  } 
  
  static get invoiceLines() : FormArray {
    return NsGet.invoice.get('Items').get('InvoiceLine') as FormArray;
  }

  static invoiceLine(l : number) {
    return NsGet.invoiceLines['controls'][l];
  }    

  static get adminCentres() {
    return NsGet.buyerParty.get('AdministrativeCentres');
  }  
 
  static get administrativeCentres() : FormArray {
    return NsGet.adminCentres.get('AdministrativeCentre') as FormArray;
  }  

  static get invoices() {
    return NsGet.namespace.get('Invoices');    
  }

  static get invoice() {
    return NsGet.invoices.get('Invoice'); 
  }

  static get invoiceHeader() {
    return NsGet.invoice.get('InvoiceHeader');    
  }

  static get corrective() {
    return NsGet.invoiceHeader.get('Corrective');    
  }

  static get reasonCode() {
    return NsGet.corrective.get('ReasonCode');    
  }

  static get reasonCodeDescription() {
    return NsGet.corrective.get('ReasonDescription');    
  }

  static get correctionMethod() {
    return NsGet.corrective.get('CorrectionMethod');    
  }

  static get correctionMethodDescription() {
    return NsGet.corrective.get('CorrectionMethodDescription');    
  }

  static get invoiceIssueData() {
    return NsGet.invoice.get('InvoiceIssueData');    
  }

  static taxLength(formGroupName : string){
    return NsGet.invoiceTaxesArray(formGroupName)['controls'].length as number;
  }

  static invoiceTaxesArray(formGroupName : string) : FormArray {
    if (NsGet.invoiceTaxesFormGroup(formGroupName) == null){
      return null;
    }
    return NsGet.invoiceTaxesFormGroup(formGroupName).get('Tax') as FormArray;    
  }

  static invoiceTaxesFormGroup(formGroupName : string) {
    return NsGet.invoices.get('Invoice').get(formGroupName);
  }

  static invoiceLineTaxes(l : number, formGroupName : string,) {    
    return NsGet.invoiceLines['controls'][l].get(formGroupName) as FormGroup;
  }

  static invoiceLineTax(l : number,formGroupName : string, t :number) {    
    return NsGet.invoiceLineTaxes(l, formGroupName).controls['Tax']['controls'][t] as FormGroup;
  }

  static invoiceLineDiscounts(l : number) {
    return NsGet.invoiceLines['controls'][l].get('DiscountsAndRebates') as FormGroup;
  }

  static invoiceLineDiscount(l : number, d : number) {    
    return  NsGet.invoiceLineDiscounts(l).controls['Discount']['controls'][d] as FormGroup;
  }

  static invoiceGeneralDiscounts(){
    return NsGet.invoiceTotals.get('GeneralDiscounts') as FormGroup;
  }

  static invoicePaymentsOnAccount(){
    return NsGet.invoiceTotals.get('PaymentsOnAccount') as FormGroup;
  }

  static invoiceGeneralSurcharges(){
    return NsGet.invoiceTotals.get('GeneralSurcharges') as FormGroup;
  }

  static invoiceGeneralDiscountsArray() : FormArray {
    return NsGet.invoiceGeneralDiscounts().get('Discount') as FormArray;    
  }  

  static invoiceGeneralSurchargesArray() : FormArray {
    return NsGet.invoiceGeneralSurcharges().get('Charge') as FormArray;    
  }  

  static invoiceReimbursableExpensesArray() : FormArray {
    return NsGet.invoiceReimbursableExpenses().get('ReimbursableExpenses') as FormArray;    
  }

  static invoiceReimbursableExpenses(){
    return NsGet.invoiceTotals.get('ReimbursableExpenses') as FormGroup;
  }

  static reimbursableExpenseBuyerParty(r : number){
    return NsGet.invoiceReimbursableExpense(r).get('ReimbursableExpensesBuyerParty') as FormGroup;
  }
  static reimbursableExpenseSellerParty(r : number){
    return NsGet.invoiceReimbursableExpense(r).get('ReimbursableExpensesSellerParty') as FormGroup;
  }

  static invoiceGeneralDiscount(d : number) {    
    return  NsGet.invoiceGeneralDiscounts().controls['Discount']['controls'][d] as FormGroup;
  }

  static invoicePaymentOnAccount(p : number) {    
    return  NsGet.invoicePaymentsOnAccount().controls['PaymentOnAccount']['controls'][p] as FormGroup;
  }  

  static invoiceGeneralCharge(gc : number) {    
    return  NsGet.invoiceGeneralSurcharges().controls['Charge']['controls'][gc] as FormGroup;
  }  

  static invoiceReimbursableExpense(r : number) {    
    return  NsGet.invoiceReimbursableExpenses().controls['ReimbursableExpenses']['controls'][r] as FormGroup;
  }    

  static invoiceLineDiscountLength(l : number){
    return NsGet.invoiceLineDiscounts(l).get('Discount')['controls'].length as number;
  }

  static generalDiscountsLength(){
    return NsGet.invoiceGeneralDiscounts().get('Discount')['controls'].length as number;
  }

  static paymentsOnAccountLength(){
    return NsGet.invoicePaymentsOnAccount().get('PaymentOnAccount')['controls'].length as number;
  }

  static generalSurchargesLength(){
    return NsGet.invoiceGeneralSurcharges().get('Charge')['controls'].length as number;
  }

  static reimbursableExpenseLength(){
    return NsGet.invoiceReimbursableExpenses().get('ReimbursableExpenses')['controls'].length as number;
  }

  static invoiceLineChargesArray(l : number) : FormArray {
    return NsGet.invoiceLines['controls'][l].get("Charges").get('Charge') as FormArray; 
  }

  static invoiceLineDiscountsArray(l : number) : FormArray {
    return NsGet.invoiceLines['controls'][l].get("DiscountsAndRebates").get('Discount') as FormArray; 
  }  
  
  static invoiceLineCharges(l : number) {
    return  NsGet.invoiceLines['controls'][l].get('Charges') as FormGroup;
  }

  static invoiceLineCharge(l : number, d : number) {        
    return NsGet.invoiceLineCharges(l).controls['Charge']['controls'][d] as FormGroup;
  }

  static invoiceLineChargeLength(l : number){
    return NsGet.invoiceLineCharges(l).get('Charge')['controls'].length as number;
  }

  static get invoiceTotals() {
    return NsGet.invoice.get('InvoiceTotals');    
  }

  static get items() {
    return NsGet.invoice.get('Items');
  }
  
  static get batch() {
    return NsGet.fileHeader.get('Batch');
  }

  static get individual() {
    return NsGet.sellerParty.get('Individual');
  }

  static get sellerLegalEntity() {
    return NsGet.sellerParty.get('LegalEntity');
  }

  static get sellerTaxIdentification() {
    return NsGet.sellerParty.get('TaxIdentification');
  }  

  static get buyerLegalEntity() {
    return NsGet.buyerParty.get('LegalEntity');
  }

  static get buyerTaxIdentification() {
    return NsGet.buyerParty.get('TaxIdentification');
  }
  
  static reimbursableExpenseBuyerPartyTaxIdentification(r : number) {
    return NsGet.reimbursableExpenseBuyerParty(r);
  }

  static reimbursableExpenseSellerPartyTaxIdentification(r : number) {
    return NsGet.reimbursableExpenseSellerParty(r);
  }

  static itemTax(formGroupName : string, l : number){
    return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax') as FormGroup;
  }

  static itemTaxControls(formGroupName : string, l : number){
    return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax')['controls'];
  }

  static itemTaxLength(formGroupName : string, l : number){
    if (NsGet.invoiceLines['controls'][l] == null){
      return 0;
    }
    return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax')['controls'].length as number;
  }

  static generalDiscountsControls(){
    return NsGet.invoiceTotals.get('GeneralDiscounts').get('Discount')['controls'];
  }

  static paymentsOnAccountControls(){
    return NsGet.invoiceTotals.get('PaymentsOnAccount').get('PaymentOnAccount')['controls'];
  }

  static generalSurchargesControls(){
    return NsGet.invoiceTotals.get('GeneralSurcharges').get('Charge')['controls'];
  }

  static reimbursableExpensesControls(){
    return NsGet.invoiceTotals.get('ReimbursableExpenses').get('ReimbursableExpenses')['controls'];
  }

  static itemDiscountsControls(l : number){
    return NsGet.invoiceLines['controls'][l].get('DiscountsAndRebates').get('Discount')['controls'];
  }

  static itemDiscountLength(l : number){
    if (NsGet.invoiceLines['controls'][l] == null){
      return 0;
    }
    return NsGet.invoiceLines['controls'][l].get('DiscountsAndRebates').get('Discount')['controls'].length as number;    
  }
  
  static itemChargesControls(l : number){
    return NsGet.invoiceLines['controls'][l].get('Charges').get('Charge')['controls'];
  }

  static itemChargeLength(l : number){
    if (NsGet.invoiceLines['controls'][l] == null){
      return 0;
    }
    return NsGet.invoiceLines['controls'][l].get('Charges').get('Charge')['controls'].length as number;
  }  

  static invoiceTaxTaxableBase(formGroupName : string, t :number) {      
    return NsGet.taxes('Invoices_Invoice', formGroupName, t)['controls']['TaxAmount'].get('TotalAmount');
  }
  
}