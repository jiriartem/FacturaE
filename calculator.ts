import { Nsfg } from "../Namespace/nsFG";
import { NsGet } from "../Namespace/nsGet";
import { NsGetVal } from "../Namespace/nsGetValues";
import { FN } from "./FormatNumbers";

//Nsfg: FacturaE Namespace Form Group
export class Calculator { 

  constructor() {       
  }
  
  get NsGet() {
    return NsGet;
  } 

  static invoiceLineDiscountAmount(l : number, d : number) {
    try{
      const rate = NsGetVal.invoiceLineDiscountRate(l, d);
      const taxableBaseTotalAmount = NsGetVal.invoiceLineTotalCost(l);
      const discountAmount = (rate * taxableBaseTotalAmount / 100);
      NsGet.invoiceLineDiscount(l, d).get('DiscountAmount._text').setValue(FN.fNumber(discountAmount));
      this.setGrossAmount(l);
    } catch(Error){
      console.log("Calculator invoiceLineDiscountAmount: " + l + ": " + Error);
    }
  }

  static invoiceGeneralDiscountAmount(d: number) {
    try{
      const rate = NsGetVal.invoiceGeneralDiscountRate(d);
      const totalGrossAmount = NsGetVal.totalGrossAmount();
      const discountAmount = (rate * totalGrossAmount / 100);
      NsGet.invoiceGeneralDiscount(d).get('DiscountAmount._text').setValue(FN.fNumber(discountAmount));      
    } catch(Error){
      console.log("Calculator invoiceGeneralDiscountAmount: " + d + ": " + Error);
    }
  }

  static invoiceTotalGeneralDiscounts() {
    try{    
    let totalGeneralDiscounts = 0;
    for (let gd = 0; gd < Number(NsGet.generalDiscountsLength()); gd++) {      
      totalGeneralDiscounts += Number(NsGetVal.invoiceGeneralDiscountAmount(gd));
    }
    
    NsGet.invoiceTotals.get('TotalGeneralDiscounts._text').setValue(FN.fNumber(totalGeneralDiscounts));  
    } catch(Error){
      console.log("Calculator invoiceTotalGeneralDiscounts: : " + Error);
    }
  }

  static invoiceTotalPaymentsOnAccount() {
    try{    
    let total = 0;
    for (let p = 0; p < Number(NsGet.paymentsOnAccountLength()); p++) {      
      total += Number(NsGetVal.invoicePaymentOnAccountAmount(p));
    }
    
    NsGet.invoiceTotals.get('TotalPaymentsOnAccount._text').setValue(FN.fNumber(total));  
    } catch(Error){
      console.log("Calculator invoiceTotalPaymentsOnAccount: : " + Error);
    }
  }

  static invoiceGeneralChargeAmount(c: number) {
    try{
      const rate = NsGetVal.invoiceGeneralChargeRate(c);
      const totalGrossAmount = NsGetVal.totalGrossAmount();
      const chargeAmount = (rate * totalGrossAmount / 100);
      NsGet.invoiceGeneralCharge(c).get('ChargeAmount._text').setValue(FN.fNumber(chargeAmount));      
    } catch(Error){
      console.log("Calculator invoiceGeneralChargeAmount: " + c + ": " + Error);
    }
  }

  static invoiceTotalGeneralSurcharges() {
    try{    
    let totalGeneralSurcharges = 0;
    for (let gc = 0; gc < Number(NsGet.generalSurchargesLength()); gc++) {      
      totalGeneralSurcharges += Number(NsGetVal.invoiceGeneralChargeAmount(gc));
    }
    
    NsGet.invoiceTotals.get('TotalGeneralSurcharges._text').setValue(FN.fNumber(totalGeneralSurcharges));  
    } catch(Error){
      console.log("Calculator invoiceTotalGeneralSurcharges: : " + Error);
    }
  }

  static invoiceReimbursableExpensesTotalAmount(r: number) {
    try{    
    let reimbursableExpensesTotalAmount = 0;
    for (let r = 0; r < NsGet.invoiceReimbursableExpenses.length; r++) {      
      reimbursableExpensesTotalAmount += Number(NsGetVal.invoiceGeneralReimbursableExpensesAmount(r));
    }
    
    NsGet.invoiceTotals.get('TotalReimbursableExpenses._text').setValue(FN.fNumber(reimbursableExpensesTotalAmount));  
    } catch(Error){
      console.log("Calculator invoiceReimbursableExpensesTotalAmount: " + r + ": " + Error);
    }
  }

  static invoiceLineChargeAmount(l : number, c : number) {
    try{
      const rate = NsGetVal.invoiceLineChargeRate(l, c);
      const taxableBaseTotalAmount = NsGetVal.invoiceLineTotalCost(l);
      const chargeAmount = (rate * taxableBaseTotalAmount / 100);
      NsGet.invoiceLineCharge(l, c).get('ChargeAmount._text').setValue(FN.fNumber(chargeAmount));
      this.setGrossAmount(l);
    } catch(Error){
      console.log("Calculator invoiceLineChargeAmount: " + l + ": " + Error);
    }
  }
  
  static invoiceLinesTotalCost(l : number) {
    try
    {
      const quantity = NsGetVal.invoiceLineQuantity(l);
      const price = NsGetVal.invoiceLineUnitPriceWithoutTax(l);
      const totalCost = (quantity * price);
      NsGet.invoiceLine(l).get('TotalCost._text').setValue(FN.fNumber(totalCost));
    } catch(Error){
      console.log("Calculator invoiceLinesTotalCost: " + l + ": " + Error);
    }
  }

  /* Differences depending on tax type code?*/
  static invoiceLineTaxesTotalCost(formGroupName :string, l: number, t :number) {
    try
    {
      const rate = NsGetVal.invoiceLineTaxRate(formGroupName, l, t);
      const taxableBaseTotalAmount = NsGetVal.invoiceLineTotalCost(l);
      const taxAmountTotalAmount = (rate * taxableBaseTotalAmount / 100);      
      NsGet.invoiceLineTax(l,formGroupName, t)['controls']['TaxableBase'].get('TotalAmount._text').setValue(FN.fNumber(taxableBaseTotalAmount));
      NsGet.invoiceLineTax(l,formGroupName, t)['controls']['TaxAmount'].get('TotalAmount._text').setValue(FN.fNumber(taxAmountTotalAmount));
    } catch(Error){
      console.log("Calculator invoiceLineTaxesTotalCost: L:" + l + " - T:" + t + ": " + Error);
    }
  }
    
  static invoiceTaxesTotalCost(formGroupName :string) {
    try
    {
      Nsfg.removeAllTaxes(formGroupName);      
            
      let totalTax = 0;
      //Loop lines
      for (let li = 0; li < NsGet.invoiceLines.length; li++) {
        //loop taxes, same formGroupName
        for (let tax = 0; tax < NsGet.itemTaxLength(formGroupName, li); tax++) {          
          const taxTypeCode = NsGetVal.lineTaxTypeCode(formGroupName, li, tax); 
          const taxRate = NsGetVal.invoiceLineTaxRate(formGroupName, li, tax);          
          const taxBase = NsGetVal.invoiceLineTaxableBase(formGroupName, li, tax);
          const taxAmount = NsGetVal.invoiceLineTaxTotalAmount(formGroupName, li, tax);    
          totalTax += Number(taxAmount);       
          //Check Total Array
          let found = false;
          //Find Total Tax of that Rate and Update
          for (let itt = 0; itt < NsGet.taxLength(formGroupName); itt++) {            
            if (NsGetVal.taxTypeCode(formGroupName, itt) == taxTypeCode){              
              if (NsGetVal.taxRate(formGroupName, itt) == taxRate){                
                found = true;                
                this.setTax(formGroupName, itt, taxTypeCode, taxRate, taxBase, taxAmount);
                break;
              }
            }
          }

          //If not found Add Total Tax by Rate
          if (!found){            
            Nsfg.addTax(formGroupName);
            this.setTax(formGroupName, NsGet.taxLength(formGroupName) -1, taxTypeCode, taxRate, taxBase, taxAmount);
          }
        }
      };
      let field = 'Total';
      if (formGroupName != 'TaxesOutputs'){
        field += 'TaxesWithheld';
      }
      else{
        field += 'TaxOutputs'; //no TaxesOutputs...
      }
      NsGet.invoiceTotals.get(field + '._text').setValue(FN.fNumber(totalTax));
    } catch(Error){
      console.log("Error. Calculator invoiceTaxesTotalCost:" + Error);
    }
  }  

  static setTax(formGroupName: string, t: number, taxTypeCode: string, taxRate: number, taxableBase: number, taxAmount: number){
    NsGet.taxTypeCode('Invoices_Invoice', formGroupName, null, t).get('_text').setValue(taxTypeCode);
    NsGet.taxRate('Invoices_Invoice', formGroupName, null, t ).get('_text').setValue(taxRate);    

    const prevTaxableBase = NsGetVal.taxTasableBase(formGroupName, t);
    const totalTaxableBase = Number(taxableBase) + Number(prevTaxableBase);

    const prevTaxAmount = NsGetVal.taxTotalAmount(formGroupName, t);
    const totalTaxAmount = Number(taxAmount) + Number(prevTaxAmount);

    NsGet.taxableBase('Invoices_Invoice', formGroupName, null, t).get('TotalAmount._text').setValue(FN.fNumber(totalTaxableBase));
    NsGet.taxAmount('Invoices_Invoice', formGroupName, null, t).get('TotalAmount._text').setValue(FN.fNumber(totalTaxAmount));
  }

  static resetInvoiceTotals() {
    try
    {
      //Suma de importes brutos de los detalles
      this.setTotalGrossAmount();

      NsGet.invoiceTotals.get('TotalGeneralDiscounts._text').setValue(0);  
      NsGet.invoiceTotals.get('TotalGeneralSurcharges._text').setValue(0);
      NsGet.invoiceTotals.get('TotalPaymentsOnAccount._text').setValue(0);

      //Importe bruto - Descuentos + Cargos = Importe Bruto antes de impuestos
      this.setTotalGrossAmountBeforeTaxes(0, 0, 0);

      //Importe Bruto antes de impuestos + Imp. Repercutidos - Imp. Retenidos = Total Factura
      this.setInvoiceTotal(0, 0, 0); 

      //Total a pagar. Resultado de: InvoiceTotal - (Total subvenciones + TotalPaymentsOnAccount).
      // En Total subvenciones se sumarán las cantidades especificadas en los bloques Subsidies.
      this.setTotalOutstandingAmount(0, 0, 0); 

      //Total Factura + Suplidos + Gastos Financieros = Total a Ejecutar
      this.setTotalExecutableAmount(0, 0, 0); 
    } catch(Error){
      console.log("Error. Calculator resetInvoiceTotals: " + Error);
    }
  }

  static invoiceTotals() {
    try
    {
      //Suma de importes brutos de los detalles
      this.setTotalGrossAmount();

      //Importe bruto - Descuentos + Cargos = Importe Bruto antes de impuestos
      this.setTotalGrossAmountBeforeTaxes(NsGetVal.totalGrossAmount(), NsGetVal.totalGeneralDiscounts(), NsGetVal.totalGeneralSurcharges());

      //Importe Bruto antes de impuestos + Imp. Repercutidos - Imp. Retenidos = Total Factura
      this.setInvoiceTotal(NsGetVal.totalGrossAmountBeforeTaxes(), NsGetVal.totalTaxOutputs(), NsGetVal.totalTaxesWithheld()); 

      //Total a pagar. Resultado de: InvoiceTotal - (Total subvenciones + TotalPaymentsOnAccount).
      // En Total subvenciones se sumarán las cantidades especificadas en los bloques Subsidies.
      this.setTotalOutstandingAmount(NsGetVal.invoiceTotal(), NsGetVal.totalSubsidies(), NsGetVal.totalPaymentsOnAccount()); 

      //Total Factura + Suplidos + Gastos Financieros = Total a Ejecutar
      this.setTotalExecutableAmount(NsGetVal.invoiceTotal(), NsGetVal.totalReimbursableExpenses(), NsGetVal.totalFinancialExpenses());      

    } catch(Error){
      console.log("Error. Calculator invoiceTotalCost: " + Error);
    }
  }

  //Suma de importes brutos de los detalles
  static setTotalGrossAmount(){
    let totalGrossAmount = 0;
    for (let l = 0; l < NsGet.invoiceLines.length; l++) {
      this.setGrossAmount(l);
      totalGrossAmount += Number(NsGetVal.grossAmount(l));
    }
    
    NsGet.invoiceTotals.get('TotalGrossAmount._text').setValue(FN.fNumber(totalGrossAmount));    
  }

  //Invoice Line -> Total Cost - DiscountAmount + ChargeAmount = importe brutos de la línea
  static setGrossAmount(l : number){
      const grossAmount = Number(NsGetVal.totalCost(l)) - Number(NsGetVal.discountAmount(l))+ Number(NsGetVal.chargeAmount(l));      
      NsGet.invoiceLine(l).get('GrossAmount._text').setValue(FN.fNumber(grossAmount));      
  }

  //Importe bruto - Descuentos + Cargos = Importe Bruto antes de impuestos
  static setTotalGrossAmountBeforeTaxes(totalGrossAmount: number, totalGeneralDiscounts: number, totalGeneralSurcharges: number){
      const totalGrossAmountBeforeTaxes = Number(totalGrossAmount) - Number(totalGeneralDiscounts) + Number(totalGeneralSurcharges);      
      NsGet.invoiceTotals.get('TotalGrossAmountBeforeTaxes._text').setValue(FN.fNumber(totalGrossAmountBeforeTaxes));
      
  }

  //Importe Bruto antes de impuestos + Imp. Repercutidos - Imp. Retenidos = Total Factura
  static setInvoiceTotal(totalGrossAmountBeforeTaxes: number, totalTaxOutputs: number, totalTaxesWithheld: number){
    const invoiceTotal = Number(totalGrossAmountBeforeTaxes) + Number(totalTaxOutputs) - Number(totalTaxesWithheld);    
    NsGet.invoiceTotals.get('InvoiceTotal._text').setValue(FN.fNumber(invoiceTotal));    
  }

  //Total a pagar. Resultado de: InvoiceTotal - (Total subvenciones + TotalPaymentsOnAccount).
  // En Total subvenciones se sumarán las cantidades especificadas en los bloques Subsidies.
  static setTotalOutstandingAmount(invoiceTotal : number, totalSubsidies : number, totalPaymentsOnAccount : number){
    const totalOutstandingAmount = Number(invoiceTotal) - (Number(totalSubsidies) + Number(totalPaymentsOnAccount));    
    NsGet.invoiceTotals.get('TotalOutstandingAmount._text').setValue(FN.fNumber(totalOutstandingAmount));    
  }

  //Total Factura + Suplidos + Gastos Financieros = Total a Ejecutar
  static setTotalExecutableAmount(invoiceTotal: number, reimbursableExpensesAmount: number, totalFinancialExpenses: number){
    const totalExecutableAmount = Number(invoiceTotal) + Number(reimbursableExpensesAmount) + Number(totalFinancialExpenses);    
    NsGet.invoiceTotals.get('TotalExecutableAmount._text').setValue(FN.fNumber(totalExecutableAmount));    
  }
  
}
