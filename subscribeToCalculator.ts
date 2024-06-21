import { NsGet } from "../Namespace/nsGet";
import { Calculator } from "./calculator";

//Nsfg: FacturaE Namespace Form Group
export class SubscribeToCalculator {  
     
  constructor() {       
  }

  get NsGet() {
    return NsGet;
  }  

  static addInvoiceLine(l : number) {
    SubscribeToCalculator.invoiceLinesTotalCost(l);
    SubscribeToCalculator.totals(l, null, null);
  }

  static addInvoiceLineTax(l : number, formGroupName :string, t : number) {
    SubscribeToCalculator.invoiceLineTaxesTotalCost(l, formGroupName, t);
    SubscribeToCalculator.totalTax(l, formGroupName, t);    
    SubscribeToCalculator.totals(l, formGroupName, t);
  }

  static addInvoiceLineCharge(l : number, c : number) {
    NsGet.invoiceLineCharge(l, c).get('ChargeRate._text').valueChanges.subscribe((res:any)=>{
      Calculator.invoiceLineChargeAmount(l, c);
      Calculator.invoiceTotals()
    });    
  }

  static addInvoiceGeneralDiscount(gd: number) {
    NsGet.invoiceGeneralDiscount(gd).get('DiscountRate._text').valueChanges.subscribe((res:any)=>{
      Calculator.invoiceGeneralDiscountAmount(gd);
      Calculator.invoiceTotalGeneralDiscounts();
      Calculator.invoiceTotals();
    });
  }

  static addInvoicePaymentOnAccount(p: number) {
    NsGet.invoicePaymentOnAccount(p).get('PaymentOnAccountAmount._text').valueChanges.subscribe((res:any)=>{      
      Calculator.invoiceTotalPaymentsOnAccount();
      Calculator.invoiceTotals();
    });
  }

  static addInvoiceGeneralCharge(gc: number) {
    NsGet.invoiceGeneralCharge(gc).get('ChargeRate._text').valueChanges.subscribe((res:any)=>{
      Calculator.invoiceGeneralChargeAmount(gc);
      Calculator.invoiceTotalGeneralSurcharges();
      Calculator.invoiceTotals();
    });
  }

  static addInvoiceReimbursableExpense(r: number) {
    NsGet.invoiceReimbursableExpense(r).get('ReimbursableExpensesAmount._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceReimbursableExpensesTotalAmount(r)});    
  }
  
  static addInvoiceLineDiscount(l : number, d : number) {
    NsGet.invoiceLineDiscount(l, d).get('DiscountRate._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceLineDiscountAmount(l, d)});    
  }

  static invoiceLinesTotalCost(l : number) {
    NsGet.invoiceLine(l).get('Quantity._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceLinesTotalCost(l)});
    NsGet.invoiceLine(l).get('UnitPriceWithoutTax._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceLinesTotalCost(l)})
  }

  static invoiceLineTaxesTotalCost(l: number, formGroupName :string, t: number) {    
    NsGet.invoiceLineTax(l, formGroupName, t).get('TaxRate._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceLineTaxesTotalCost(formGroupName, l, t)});
    NsGet.invoiceLine(l).get('TotalCost._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceLineTaxesTotalCost(formGroupName, l, t)});
  }

  static totalTax(l: number, formGroupName :string, t: number) {
    NsGet.invoiceLineTax(l, formGroupName, t).get('TaxTypeCode._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceTaxesTotalCost(formGroupName)});
    NsGet.invoiceLineTax(l,formGroupName, t).get('TaxRate._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceTaxesTotalCost(formGroupName)});
    NsGet.invoiceLine(l).get('TotalCost._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceTaxesTotalCost(formGroupName)});
  }

  static totals(l: number, formGroupName :string, t: number){
    if (formGroupName != null && t != null){
      NsGet.invoiceLineTax(l,formGroupName, t).get('TaxTypeCode._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceTotals()});
      NsGet.invoiceLineTax(l,formGroupName, t).get('TaxRate._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceTotals()});
    }
    else{
      NsGet.invoiceLine(l).get('TotalCost._text').valueChanges.subscribe((res:any)=>{Calculator.invoiceTotals()});
    }    
  }

  static subscribeTotalFinances() {
    NsGet.invoiceTotals.get('TotalFinancialExpenses._text').valueChanges.subscribe((res:any)=>{      
      Calculator.invoiceTotals();
    });
  }
}