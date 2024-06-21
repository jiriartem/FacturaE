import { NsGet } from "./nsGet";

//NsGetVal: FacturaE Namespace Get Values
export class NsGetVal {  

  static taxRate(formGroupName : string, t :number) : number {    
    if (NsGet.invoice.get(formGroupName).get('Tax')['controls'][t].get('TaxRate._text').value == null)
    {
      return 0;
    }
    return NsGet.invoice.get(formGroupName).get('Tax')['controls'][t].get('TaxRate._text').value.replace('.','').replace(',','.') as number;
  } 

  static lineTaxTypeCode(formGroupName :string, l?: number, t?: number): string {    
    return NsGet.invoiceLines['controls'][l].get(formGroupName).get('Tax')['controls'][t].get('TaxTypeCode._text').value as string;              
  }

  static taxTypeCode(formGroupName :string, t?: number): string {        
    return NsGet.invoice.get(formGroupName).get('Tax')['controls'][t].get('TaxTypeCode._text').value as string;              
  }  

  static invoiceLineQuantity(l : number) : number {
    if (NsGet.invoiceLines['controls'][l].get('Quantity._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceLines['controls'][l].get('Quantity._text').value.replace('.','').replace(',','.') as number;
  }
  
  static invoiceLineUnitPriceWithoutTax(l : number) : number {
    if (NsGet.invoiceLines['controls'][l].get('UnitPriceWithoutTax._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceLines['controls'][l].get('UnitPriceWithoutTax._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceLineTotalCost(l : number) : number {
    if (NsGet.invoiceLines['controls'][l].get('TotalCost._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceLines['controls'][l].get('TotalCost._text').value.replace('.','').replace(',','.') as number;
  }    

  static invoiceLineTaxRate(formGroupName : string, l : number, t :number) : number {    
    if (NsGet.itemTax(formGroupName, l)['controls'][t].get('TaxRate._text').value == null)
    {
      return 0;
    }
    return NsGet.itemTax(formGroupName,l)['controls'][t].get('TaxRate._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceLineTaxableBase(formGroupName : string, l : number, t :number) : number {    
    if (NsGet.invoiceLineTax(l,formGroupName, t)['controls']['TaxableBase'].get('TotalAmount._text').value == null)
    {
      return 0;
    }    
    return NsGet.invoiceLineTax(l, formGroupName, t)['controls']['TaxableBase'].get('TotalAmount._text').value.replace('.','').replace(',','.') as number;
  } 

  static invoiceLineTaxTotalAmount(formGroupName : string, l : number, t :number) : number {        
    if (NsGet.invoiceLineTax(l, formGroupName, t)['controls']['TaxAmount'].get('TotalAmount._text').value == null)
    {
      return 0;
    }    
    return NsGet.invoiceLineTax(l, formGroupName, t)['controls']['TaxAmount'].get('TotalAmount._text').value.replace('.','').replace(',','.') as number;
  }  

  static taxTotalAmount(formGroupName: string, t: number) {
    if (NsGet.taxAmount('Invoices_Invoice', formGroupName, null, t).get('TotalAmount._text').value == null)
    {
      return 0;
    }    
    return NsGet.taxAmount('Invoices_Invoice', formGroupName, null,  t).get('TotalAmount._text').value.replace('.','').replace(',','.') as number;
  }

  static taxTasableBase(formGroupName: string, t: number) {
    if (NsGet.taxableBase('Invoices_Invoice', formGroupName, null, t).get('TotalAmount._text').value == null)
    {
      return 0;
    }    
    return NsGet.taxableBase('Invoices_Invoice', formGroupName, null,  t).get('TotalAmount._text').value.replace('.','').replace(',','.') as number;
  } 

  static totalGrossAmount(): number {
    if (NsGet.invoiceTotals.get('TotalGrossAmount._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalGrossAmount._text').value.replace('.','').replace(',','.') as number;
  }

  static totalGeneralDiscounts(): number {
    if (NsGet.invoiceTotals.get('TotalGeneralDiscounts._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalGeneralDiscounts._text').value.replace('.','').replace(',','.') as number;
  }

  static totalGeneralSurcharges(): number {
    if (NsGet.invoiceTotals.get('TotalGeneralSurcharges._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalGeneralSurcharges._text').value.replace('.','').replace(',','.') as number;
  }

  static totalGrossAmountBeforeTaxes(): number {
    if (NsGet.invoiceTotals.get('TotalGrossAmountBeforeTaxes._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalGrossAmountBeforeTaxes._text').value.replace('.','').replace(',','.') as number;
  }

  static totalTaxOutputs(): number {
    if (NsGet.invoiceTotals.get('TotalTaxOutputs._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalTaxOutputs._text').value.replace('.','').replace(',','.') as number;
  }

  static totalTaxesWithheld(): number {
    if (NsGet.invoiceTotals.get('TotalTaxesWithheld._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalTaxesWithheld._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceTotal(): number {
    if (NsGet.invoiceTotals.get('InvoiceTotal._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('InvoiceTotal._text').value.replace('.','').replace(',','.') as number;
  }

  static totalReimbursableExpenses(): number {
    if (NsGet.invoiceTotals.get('TotalReimbursableExpenses._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalReimbursableExpenses._text').value.replace('.','').replace(',','.') as number;
  }

  static totalFinancialExpenses(): number {
    if (NsGet.invoiceTotals.get('TotalFinancialExpenses._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalFinancialExpenses._text').value.replace('.','').replace(',','.') as number;
  }

  static totalCost(l: number)  : number {
    if (NsGet.invoiceLines['controls'][l].get('TotalCost._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceLines['controls'][l].get('TotalCost._text').value.replace('.','').replace(',','.') as number;
  }

  static discountAmount(l: number)  : number {
    let discountAmount = 0;
    for (let d = 0; d < NsGet.invoiceLineDiscountLength(l); d++) {      
      discountAmount += NsGetVal.discountDiscountAmount(l, d);
    }

    return discountAmount;
  }

  static discountDiscountAmount(l: number, d : number)  : number {
    if (NsGet.invoiceLineDiscount(l, d).get('DiscountAmount._text').value == null){
      return 0;
    }    
    return NsGet.invoiceLineDiscount(l, d).get('DiscountAmount._text').value.replace('.','').replace(',','.') as number;    
  }

  static chargeAmount(l: number)  : number {
    let chargeAmount = 0;
    for (let c = 0; c < NsGet.invoiceLineChargeLength(l); c++) {      
      chargeAmount += NsGetVal.chargeChargeAmount(l, c);
    }

    return chargeAmount;
  }

  static chargeChargeAmount(l: number, c : number) : number{
    if (NsGet.invoiceLineCharge(l, c).get('ChargeAmount._text').value == null){
      return 0;
    }    
    return NsGet.invoiceLineCharge(l, c).get('ChargeAmount._text').value.replace('.','').replace(',','.') as number;    
  }
  
  static grossAmount(l: number) : number{
    if (NsGet.invoiceLines['controls'][l].get('GrossAmount._text').value == null){
      return 0;
    }
    return NsGet.invoiceLines['controls'][l].get('GrossAmount._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceGeneralReimbursableExpensesAmount(r :number) : number {    
    if (NsGet.invoiceReimbursableExpense(r).get('ReimbursableExpensesAmount._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceReimbursableExpense(r).get('ReimbursableExpensesAmount._text').value.replace('.','').replace(',','.') as number;
  }
  
  static invoiceGeneralDiscountRate(gd :number) : number {    
    if (NsGet.invoiceGeneralDiscount(gd).get('DiscountRate._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceGeneralDiscount(gd).get('DiscountRate._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceGeneralDiscountAmount(gd :number) : number {    
    if (NsGet.invoiceGeneralDiscount(gd).get('DiscountAmount._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceGeneralDiscount(gd).get('DiscountAmount._text').value.replace('.','').replace(',','.') as number;
  }

  static invoicePaymentOnAccountAmount(p :number) : number {    
    if (NsGet.invoicePaymentOnAccount(p).get('PaymentOnAccountAmount._text').value == null)
    {
      return 0;
    }
    return NsGet.invoicePaymentOnAccount(p).get('PaymentOnAccountAmount._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceGeneralChargeRate(gc :number) : number {    
    if (NsGet.invoiceGeneralCharge(gc).get('ChargeRate._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceGeneralCharge(gc).get('ChargeRate._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceGeneralChargeAmount(gc :number) : number {    
    if (NsGet.invoiceGeneralCharge(gc).get('ChargeAmount._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceGeneralCharge(gc).get('ChargeAmount._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceLineDiscountRate(l : number, d :number) : number {    
    if (NsGet.invoiceLineDiscount(l, d).get('DiscountRate._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceLineDiscount(l,d).get('DiscountRate._text').value.replace('.','').replace(',','.') as number;
  }

  static invoiceLineChargeRate(l : number, d :number) : number {    
    if (NsGet.invoiceLineCharge(l, d).get('ChargeRate._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceLineCharge(l,d).get('ChargeRate._text').value.replace('.','').replace(',','.') as number;
  }  

  //No existe TotalSubsidies como tal en el esquema
  static totalSubsidies(): any {    
    let totalSubsidies = 0;
    //for (let c = 0; c < NsGet.invoiceSubsidiesLength(); c++) {      
      //totalSubsidies += NsGetVal.subsidyAmount(c);
    //}

    return totalSubsidies;
  }
  static totalPaymentsOnAccount(): any {    
    if (NsGet.invoiceTotals.get('TotalPaymentsOnAccount._text').value == null)
    {
      return 0;
    }
    return NsGet.invoiceTotals.get('TotalPaymentsOnAccount._text').value.replace('.','').replace(',','.') as number;
  }
  
}