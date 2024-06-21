import { Component, ViewChild } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { SubscribeToCalculator } from "../Calculator/subscribeToCalculator";
import { FileHeaderComponent } from "../FileHeader/fileHeader.component";
import { NsGet } from "./nsGet";
import { NsFB } from "./nsFB";
import { Calculator } from "../Calculator/calculator";

@Component({
  template: ''
})

//Nsfg: FacturaE Namespace FormGroup
export class Nsfg {
 
  @ViewChild(FileHeaderComponent) fileHeaderFormGroup: FileHeaderComponent;

  constructor() {       
  }

  get NsGet() {
    return NsGet;
  }  
  
  static addInvoiceLine() {
    try{
      if (NsGet.invoiceLines != undefined){
        NsGet.invoiceLines.push(NsFB.newInvoiceLine());      
        SubscribeToCalculator.addInvoiceLine(NsGet.invoiceLines.length - 1);
      }
    } catch (e) {
      console.log('Error en Nsfg addInvoiceLine: ' + e); 
    }
  }

  static removeInvoiceLine(l:number) {
    try{   
      NsGet.invoiceLines.removeAt(l);
      Calculator.invoiceTotals();
    } catch (e) {
      console.log('Error en Nsfg removeInvoiceLine line: ' + l + " , "  + e); 
    }
  }

  static removeAllInvoiceLines() {
    try{ 
    let l = NsGet.invoiceLines.length;
    for(let n = 0; n < l; n++){
      NsGet.invoiceLines.removeAt(NsGet.invoiceLines.length - 1);
    }
    Calculator.invoiceTotals();
  } catch (e) {
    console.log('Error en Nsfg removeAllInvoiceLines: ' + e); 
  }
  }  

  static addAdministrativeCentre(data : any) {
    try{
      if (NsGet.administrativeCentres != undefined){        
        NsGet.administrativeCentres.push(NsFB.newAdministrativeCentre(data));        
      }
    } catch (e) {
      console.log('Error en Nsfg addAdministrativeCentre: ' + e); 
    }
  }

  static removeAdministrativeCentre(i:number) {   
    try{  
      NsGet.administrativeCentres.removeAt(i);
    } catch (e) {
      console.log('Error en Nsfg removeAdministrativeCentre: ' + e); 
    }
  }

  static removeAllAdministrativeCentres() {
    try{ 
      let l = NsGet.administrativeCentres.length;
      for(let n = 0; n < l; n++){
        NsGet.administrativeCentres.removeAt(NsGet.administrativeCentres.length - 1);
      }    
    } catch (e) {
      console.log('Error en Nsfg removeAllAdministrativeCentres: ' + e); 
    }
  }  

  static lineTaxes(formGroupName: string, l:number) : FormArray {
    try{ 
      if (NsGet.invoiceLines != null && NsGet.invoiceLines['controls'][l] != null && NsGet.invoiceLines['controls'][l].get(formGroupName)!= null){
        return NsGet.invoiceLines['controls'][l].get(formGroupName).get("Tax") as FormArray;       
      }
      return null;
    } catch (e) {
      console.log('Error en Nsfg lineTaxes line: ' + l + " , " + e); 
    }
  }  

  static addLineTax(formGroupName : string, l:number) {    
    try{ 
      if (Nsfg.lineTaxes(formGroupName, l) != undefined){
        Nsfg.lineTaxes(formGroupName, l).push(NsFB.newTax());
        SubscribeToCalculator.addInvoiceLineTax(l, formGroupName, NsGet.itemTaxLength(formGroupName, l)-1);        
      }    
    } catch (e) {
      console.log('Error en Nsfg addLineTax line: ' + l + " , " + e); 
    }
  }  

  static removeLineTax(formGroupName : string, l:number, t:number) {  
    try{       
      if (Nsfg.lineTaxes(formGroupName, l) != undefined){
        Nsfg.lineTaxes(formGroupName, l).removeAt(t);
        Calculator.invoiceTaxesTotalCost(formGroupName);
        Calculator.invoiceTotals();     
      }    
    } catch (e) {
      console.log('Error en Nsfg removeLineTax line: ' + l + " , " + e); 
    }
  }

  static removeAllLineTaxes(formGroupName : string, l:number) {
    try{     
      if (Nsfg.lineTaxes(formGroupName, l) != undefined){
        let len = Nsfg.lineTaxes(formGroupName, l).length;
        for(let n = 0; n < len; n++){
          Nsfg.lineTaxes(formGroupName, l).removeAt(Nsfg.lineTaxes(formGroupName, l).length - 1);
        }
      }
      Calculator.invoiceTaxesTotalCost(formGroupName);
      Calculator.invoiceTotals();
    } catch (e) {
      console.log('Error en Nsfg removeAllLineTaxes line: ' + l + " , " + e); 
    }
  }

  static lineCharges(l:number) : FormArray {
    try{ 
      if (NsGet.invoiceLines != null && NsGet.invoiceLines['controls'][l] != null && NsGet.invoiceLines['controls'][l].get('Charges')!= null){
        return NsGet.invoiceLines['controls'][l].get('Charges').get('Charge') as FormArray;       
      }
      return null;
    } catch (e) {
      console.log('Error en Nsfg lineCharges line: ' + l + " , " + e); 
    }
  }  

  static addLineCharge(l:number) {    
    try{ 
      if (Nsfg.lineCharges(l) != undefined){
        Nsfg.lineCharges(l).push(NsFB.newCharge());
        SubscribeToCalculator.addInvoiceLineCharge(l, NsGet.itemChargeLength(l)-1);    
      }
    } catch (e) {
      console.log('Error en Nsfg addLineCharge line: ' + l + " , " + e); 
    }
  }

  static removeLineCharge(l:number, c:number) { 
    try{        
      if (Nsfg.lineCharges(l) != undefined){
        Nsfg.lineCharges(l).removeAt(c);
        Calculator.invoiceTotals();
      }
    } catch (e) {
      console.log('Error en Nsfg removeLineCharge line: ' + l + " , " + e); 
    } 
  }

  static removeAllLineCharges(l:number) {   
    try{  
    if (Nsfg.lineCharges(l) != undefined){      
      for(let n = 0; n < Nsfg.lineCharges(l).length; n++){
        Nsfg.lineCharges(l).removeAt(Nsfg.lineCharges(l).length - 1);
      }
      Calculator.invoiceTotals();
    }    
  } catch (e) {
    console.log('Error en Nsfg removeAllLineCharges line: ' + l + " , " + e); 
  }
  }

  static generalDiscounts() : FormArray {
    try{ 
      if (NsGet.invoiceTotals != null && NsGet.invoiceTotals.get('GeneralDiscounts')!= null){
        return NsGet.invoiceTotals.get('GeneralDiscounts').get('Discount') as FormArray;       
      }
      return null;
    } catch (e) {
      console.log('Error en Nsfg generalDiscounts: ' + e); 
    }
  }  

  static addGeneralDiscount() {   
    try{  
      if (Nsfg.generalDiscounts() != undefined){
        Nsfg.generalDiscounts().push(NsFB.newDiscount());
        SubscribeToCalculator.addInvoiceGeneralDiscount(NsGet.generalDiscountsLength()-1);    
      }    
    } catch (e) {
      console.log('Error en Nsfg addGeneralDiscount: ' + e); 
    }
  }

  static removeGeneralDiscount(gd:number) {   
    try{      
      if (Nsfg.generalDiscounts() != undefined){
        Nsfg.generalDiscounts().removeAt(gd);
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg removeGeneralDiscount gd: ' + gd +" , " + e); 
    }
  }

  static removeAllGeneralDiscounts() {
    try{     
      if (Nsfg.generalDiscounts() != undefined){      
        for(let n = 0; n < Nsfg.generalDiscounts().length; n++){
          Nsfg.generalDiscounts().removeAt(Nsfg.generalDiscounts().length - 1);
        }
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg removeAllGeneralDiscounts: ' + e); 
    }
  }

  static paymentsOnAccount() : FormArray {
    try{ 
      if (NsGet.invoiceTotals != null && NsGet.invoiceTotals.get('PaymentsOnAccount')!= null){
        return NsGet.invoiceTotals.get('PaymentsOnAccount').get('PaymentOnAccount') as FormArray;       
      }
      return null;
    } catch (e) {
      console.log('Error en Nsfg PaymentsOnAccount: ' + e); 
    }
  }  

  static addPaymentOnAccount() {   
    try{  
      if (Nsfg.paymentsOnAccount() != undefined){
        Nsfg.paymentsOnAccount().push(NsFB.newPaymentOnAccount());
        SubscribeToCalculator.addInvoicePaymentOnAccount(NsGet.paymentsOnAccountLength()-1);
      }    
    } catch (e) {
      console.log('Error en Nsfg addPaymentsOnAccount: ' + e); 
    }
  }

  static removePaymentOnAccount(p:number) {   
    try{      
      if (Nsfg.paymentsOnAccount() != undefined){
        Nsfg.paymentsOnAccount().removeAt(p);
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg removePaymentsOnAccount gd: ' + p +" , " + e); 
    }
  }

  static removeAllPaymentsOnAccount() {
    try{     
      if (Nsfg.paymentsOnAccount() != undefined){      
        for(let n = 0; n < Nsfg.paymentsOnAccount().length; n++){
          Nsfg.paymentsOnAccount().removeAt(NsGet.paymentsOnAccountLength() - 1);
        }
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg removeAllPaymentsOnAccount: ' + e); 
    }
  }

  static generalSurcharges() : FormArray {
    try{ 
      if (NsGet.invoiceTotals != null && NsGet.invoiceTotals.get('GeneralSurcharges')!= null){
        return NsGet.invoiceTotals.get('GeneralSurcharges').get('Charge') as FormArray;       
      }
      return null;
    } catch (e) {
      console.log('Error en Nsfg generalDiscounts: ' + e); 
    }
  }  

  static addGeneralCharge() {   
    try{  
      if (Nsfg.generalSurcharges() != undefined){
        Nsfg.generalSurcharges().push(NsFB.newCharge());
        SubscribeToCalculator.addInvoiceGeneralCharge(NsGet.generalSurchargesLength()-1);    
      }    
    } catch (e) {
      console.log('Error en Nsfg addGeneralCharge: ' + e); 
    }
  }

  static removeGeneralCharge(gd:number) {   
    try{      
      if (Nsfg.generalSurcharges() != undefined){
        Nsfg.generalSurcharges().removeAt(gd);
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg removeGeneralCharge gd: ' + gd +" , " + e); 
    }
  }

  static removeAllGeneralSurcharges() {
    try{     
      if (Nsfg.generalSurcharges() != undefined){      
        for(let n = 0; n < Nsfg.generalSurcharges().length; n++){
          Nsfg.generalSurcharges().removeAt(Nsfg.generalSurcharges().length - 1);
        }
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg removeAllGeneralSurcharges: ' + e); 
    }
  }

  static reimbursableExpenses() : FormArray {
    try{ 
      if (NsGet.invoiceTotals != null && NsGet.invoiceTotals.get('ReimbursableExpenses')!= null){
        return NsGet.invoiceTotals.get('ReimbursableExpenses').get('ReimbursableExpenses') as FormArray;       
      }
      return null;
    } catch (e) {
      console.log('Error en Nsfg reimbursableExpenses: ' + e); 
    }
  }  

  static addReimbursableExpense() {   
    try{  
      if (Nsfg.reimbursableExpenses() != undefined){
        Nsfg.reimbursableExpenses().push(NsFB.newReimbursableExpense());
        SubscribeToCalculator.addInvoiceReimbursableExpense(NsGet.reimbursableExpenseLength()-1);    
      }    
    } catch (e) {
      console.log('Error en Nsfg addReimbursableExpense: ' + e); 
    }
  }

  static removeReimbursableExpense(gd:number) {   
    try{      
      if (Nsfg.reimbursableExpenses() != undefined){
        Nsfg.reimbursableExpenses().removeAt(gd);
        Calculator.invoiceTotals();
      }  
    } catch (e) {
      console.log('Error en Nsfg removeReimbursableExpense gd: ' + gd + " , " + e); 
    }  
  }

  static removeAllReimbursableExpenses() {
    try{    
      if (Nsfg.reimbursableExpenses() != undefined){        
        for(let n = 0; n < Nsfg.reimbursableExpenses().length; n++){
          Nsfg.reimbursableExpenses().removeAt(Nsfg.reimbursableExpenses().length - 1);
        }
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg removeAllReimbursableExpenses: ' + e); 
    }
  }

  static lineDiscounts(l:number) : FormArray {
    try{ 
      if (NsGet.invoiceLines != null && NsGet.invoiceLines['controls'][l] != null && NsGet.invoiceLines['controls'][l].get('DiscountsAndRebates')!= null){
        return NsGet.invoiceLines['controls'][l].get('DiscountsAndRebates').get('Discount') as FormArray;       
      }
      return null;
    } catch (e) {
      console.log('Error en Nsfg lineDiscounts line: ' + l + " , " + e); 
    }
  }  

  static addLineDiscount(l:number) {
    try{     
      if (Nsfg.lineDiscounts(l) != undefined){
        Nsfg.lineDiscounts(l).push(NsFB.newDiscount());
        SubscribeToCalculator.addInvoiceLineDiscount(l, NsGet.itemDiscountLength(l)-1);    
      }    
    } catch (e) {
      console.log('Error en Nsfg addLineDiscount line: ' + l + " , " + e); 
    }
  }

  static removeLineDiscount(l:number, d:number) {  
    try{       
      if (Nsfg.lineDiscounts(l) != undefined){
        Nsfg.lineDiscounts(l).removeAt(d);
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg removeLineDiscount line: ' + l + " , " + e); 
    }
  }

  static removeAllLineDiscounts(l:number) {
    try{     
      if (Nsfg.lineDiscounts(l) != undefined){        
        for(let n = 0; n < Nsfg.lineDiscounts(l).length; n++){
          Nsfg.lineDiscounts(l).removeAt(Nsfg.lineDiscounts(l).length - 1);
        }
        Calculator.invoiceTotals();
      }    
    } catch (e) {
      console.log('Error en Nsfg addInvoiceLine line: ' + l + " , " + e); 
    }
  }

  static addTax(formGroupName : string) {   
    try{ 
      if (NsGet.invoiceTaxesArray(formGroupName) != undefined){
        NsGet.invoiceTaxesArray(formGroupName).push(NsFB.newTax());
      }    
    } catch (e)
    {
      console.log( formGroupName + ' Error en addTax: ' + e); 
    }
  }

  static removeTax(formGroupName : string, l:number) {   
    try{      
      NsGet.invoiceTaxesArray(formGroupName).removeAt(l);l
    } catch (e) {
      console.log('Error en Nsfg removeTax line: ' + l + " , " + e); 
    }
  }

  static removeAllTaxes(formGroupName : string) {
    try{ 
      if (NsGet.invoiceTaxesArray(formGroupName) == null){
        return;
      }
      
      let l = NsGet.invoiceTaxesArray(formGroupName).length;
      for(let n = 0; n < l; n++){
        NsGet.invoiceTaxesArray(formGroupName).removeAt(NsGet.invoiceTaxesArray(formGroupName).length - 1);
      }
    } catch (e) {
      console.log('Error en Nsfg removeAllTaxes: ' + e); 
    }
  }    

  static onLoadTotals(){
    SubscribeToCalculator.subscribeTotalFinances();
  }
}
