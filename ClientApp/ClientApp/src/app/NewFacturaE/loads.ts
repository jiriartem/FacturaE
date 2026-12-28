import { Nsfg } from '../Namespace/nsFG';
import { NsGet } from '../Namespace/nsGet';

//Loads: Loads from XML 
export class Loads {      

  constructor() {       
  }

  get NsGet() {
    return NsGet;
  }

  static loadLines(JSONData : any){
    Nsfg.removeAllInvoiceLines();
    if (JSONData.namespace.Invoices.Invoice.Items.InvoiceLine == null){
      return;
    }

    let iLinesData = JSONData.namespace.Invoices.Invoice.Items.InvoiceLine;

    let l = 0;      

    if (iLinesData.length != null){
      for(l = 0; l < iLinesData.length; l++){
        this.patchLine(JSONData, iLinesData[l], l);
      }
    }
    else {
      this.patchLine(JSONData, iLinesData, 0);      
    }
  }

  static patchLine(JSONData : any, iLinesData : any, l :number){
    Nsfg.addInvoiceLine();                  
    this.PatchValue(NsGet.invoiceLines.controls[l], iLinesData);      
    this.loadLinesRelatedData(JSONData, l);  
  }
  
  static loadLinesRelatedData(JSONData : any, l: number){
    try{
      this.loadLineTaxesAllTypes(JSONData, l);

      this.loadLineDiscounts(JSONData, l);

      this.loadLineCharges(JSONData, l);
    } catch (e){
      console.log('Error en LoadLinesRelatedData patchValue line: ' + e); 
    }
  }

  static loadLineCharges(JSONData: any, l: number) {
    let iChargesData: any;

    Nsfg.removeAllLineCharges(l);

    try{
      if (!JSONData.namespace.Invoices.Invoice.Items.InvoiceLine){
        return;
      }

      let invoiceLine = JSONData.namespace.Invoices.Invoice.Items.InvoiceLine;               

      if (invoiceLine.length > 0){
        if (JSONData.namespace.Invoices.Invoice.Items.InvoiceLine[l].Charges){
          iChargesData = JSONData.namespace.Invoices.Invoice.Items.InvoiceLine[l].Charges.Charge;
        }
      } else if (JSONData.namespace.Invoices.Invoice.Items.InvoiceLine.Charges){
        iChargesData = JSONData.namespace.Invoices.Invoice.Items.InvoiceLine.Charges.Charge;
      }      
    } catch (e){
      console.log('Error en iChargesData: ' + e); 
    }

    if (iChargesData == null){
      return;
    }

    let n = 0;      
    if (iChargesData.length != null){        
      for(n = 0; n < iChargesData.length; n++){        
        Nsfg.addLineCharge(l);          
        this.PatchValue(NsGet.invoiceLineChargesArray(l).controls[n], iChargesData[n]);          
      }
    } else{ 
      Nsfg.addLineCharge(l);     
      this.PatchValue(NsGet.invoiceLineChargesArray(l).controls[n], iChargesData);      
    }
  }
      
  static loadLineDiscounts(JSONData: any, l: number) {    
    Nsfg.removeAllLineDiscounts(l);
    let iDiscountData: any;
    try{
      let invoiceLine = JSONData.namespace.Invoices.Invoice.Items.InvoiceLine;          
      if (invoiceLine.length > 0){  
        if (JSONData.namespace.Invoices.Invoice.Items.InvoiceLine[l].DiscountsAndRebates){  
          iDiscountData = JSONData.namespace.Invoices.Invoice.Items.InvoiceLine[l].DiscountsAndRebates.Discount;
        }
      } else if (JSONData.namespace.Invoices.Invoice.Items.InvoiceLine.DiscountsAndRebates){
        iDiscountData = JSONData.namespace.Invoices.Invoice.Items.InvoiceLine.DiscountsAndRebates.Discount;
      }      
    } catch (e){
      console.log('Error en iDiscountData: ' + e); 
    }      

    if (iDiscountData == null){
      return;
    }

    let n = 0;      
    if (iDiscountData.length != null){       
      for(n = 0; n < iDiscountData.length; n++){
        Nsfg.addLineDiscount(l);        
        this.PatchValue(NsGet.invoiceLineDiscountsArray(l).controls[n], iDiscountData[n]);            
      }
    } else{      
      Nsfg.addLineDiscount(l);
      this.PatchValue(NsGet.invoiceLineDiscountsArray(l).controls[n], iDiscountData);
    }  
  }        
  
  static loadAdministrativeCentres(JSONData : any){
    Nsfg.removeAllAdministrativeCentres();  
    if (!JSONData.namespace.Parties.BuyerParty.AdministrativeCentres || !JSONData.namespace.Parties.BuyerParty.AdministrativeCentres.AdministrativeCentre){
      return;
    }
    let iCentresData = JSONData.namespace.Parties.BuyerParty.AdministrativeCentres.AdministrativeCentre;
      
    let n = 0;          
    if (iCentresData.length != null){           
      for(n = 0; n < iCentresData.length; n++){      
        Nsfg.addAdministrativeCentre(iCentresData[n]);          
        this.PatchValue(NsGet.administrativeCentres.controls[n], iCentresData[n]);              
      }
    } else{        
      //Load 3
      for(n = 0; n < 3; n++){
        Nsfg.addAdministrativeCentre(null);         
        this.PatchValue(NsGet.administrativeCentres.controls[n], iCentresData[n]);            
      }        
    }        
  }
  
  static  loadTaxesAllTypes(JSONData : any){
      try{
        if ((JSONData.namespace.Invoices.Invoice.TaxesOutputs != null) && (JSONData.namespace.Invoices.Invoice.TaxesOutputs.Tax != null)){
          this.loadTaxes('TaxesOutputs', JSONData);
        }
      } catch (e){
        console.log('TaxesOutputs Error en LoadTaxesAllTypes: ' + e); 
      }
      try{
        if ((JSONData.namespace.Invoices.Invoice.TaxesWithheld != null) && (JSONData.namespace.Invoices.Invoice.TaxesWithheld.Tax != null)){
          this.loadTaxes('TaxesWithheld', JSONData);
        }
      } catch (e){
        console.log('TaxesWithheld Error en LoadTaxesAllTypes: ' + e); 
      }       
  }
  
  static loadTaxes(formGroupName : string, JSONData : any){        
    Nsfg.removeAllTaxes(formGroupName);
    let iTaxesData: any;
    try{
      if (formGroupName == 'TaxesOutputs'){
        iTaxesData = JSONData.namespace.Invoices.Invoice.TaxesOutputs.Tax;      
      } else if(formGroupName == 'TaxesWithheld'){
        iTaxesData = JSONData.namespace.Invoices.Invoice.TaxesWithheld.Tax; 
      }
    } catch (e){
      console.log(formGroupName + ' Error en iTaxesData: ' + e); 
    }

    let n = 0;      
    if (iTaxesData.length != null){        
      for(n = 0; n < iTaxesData.length; n++){
        Nsfg.addTax(formGroupName);        
        this.PatchValue(NsGet.invoiceTaxesArray(formGroupName).controls[n], iTaxesData[n]);            
      }
    } else{      
      Nsfg.addTax(formGroupName);
      this.PatchValue(NsGet.invoiceTaxesArray(formGroupName).controls[n], iTaxesData);      
    }    
  }
  
  static loadLineTaxesAllTypes(JSONData : any, i: number){    
    this.loadLineTaxes('TaxesOutputs', JSONData, i);    
    this.loadLineTaxes('TaxesWithheld', JSONData, i);    
  }
  
  static loadLineTaxes(formGroupName : string, JSONData : any, l: number){    
    Nsfg.removeAllLineTaxes(formGroupName, l);

    let iTaxesData = this.getDataLineTaxes(formGroupName, JSONData, l);
    if (iTaxesData == null){
      return;
    }
    
    let n = 0;      
    if (iTaxesData.length != null){        
      for(n = 0; n < iTaxesData.length; n++){      
        Nsfg.addLineTax(formGroupName, l);        
        this.PatchValue(Nsfg.lineTaxes(formGroupName, l).controls[n], iTaxesData[n]);
      }
    } else{        
      Nsfg.addLineTax(formGroupName, l);
      this.PatchValue(Nsfg.lineTaxes(formGroupName, l).controls[n], iTaxesData);      
    }
  }

  static getDataLineTaxes(formGroupName : string, JSONData : any, l : number) : any{
    try {
      let invoiceLine = JSONData.namespace.Invoices.Invoice.Items.InvoiceLine;    
          
      if (invoiceLine.length > 0){
        if ((formGroupName == 'TaxesOutputs') && JSONData.namespace.Invoices.Invoice.Items.InvoiceLine[l].TaxesOutputs){
          return JSONData.namespace.Invoices.Invoice.Items.InvoiceLine[l].TaxesOutputs.Tax;
        } else if ((formGroupName == 'TaxesWithheld') && JSONData.namespace.Invoices.Invoice.Items.InvoiceLine[l].TaxesWithheld){
          return JSONData.namespace.Invoices.Invoice.Items.InvoiceLine[l].TaxesWithheld.Tax;
        }      
      } else{
        if ((formGroupName == 'TaxesOutputs') && JSONData.namespace.Invoices.Invoice.Items.InvoiceLine.TaxesOutputs){
          return JSONData.namespace.Invoices.Invoice.Items.InvoiceLine.TaxesOutputs.Tax;
        } else if ((formGroupName == 'TaxesWithheld') && JSONData.namespace.Invoices.Invoice.Items.InvoiceLine.TaxesWithheld){
          return JSONData.namespace.Invoices.Invoice.Items.InvoiceLine.TaxesWithheld.Tax;
        }
      }
    } catch (e) {
      console.log(formGroupName + ' Error en removeAllLineTaxes patchValue: ' + e);       
    }  
  }

  static loadGeneralDiscounts(JSONData: any) {
    Nsfg.removeAllGeneralDiscounts();

    if (!JSONData.namespace.Invoices.Invoice.InvoiceTotals.GeneralDiscounts || !JSONData.namespace.Invoices.Invoice.InvoiceTotals.GeneralDiscounts.Discount){
      return;
    }
    let iDiscountData: any;
    iDiscountData = JSONData.namespace.Invoices.Invoice.InvoiceTotals.GeneralDiscounts.Discount;

    let n = 0;      
    if (iDiscountData.length != null){        
      for(n = 0; n < iDiscountData.length; n++){
        Nsfg.addGeneralDiscount();
        this.PatchValue(NsGet.invoiceGeneralDiscountsArray().controls[n],iDiscountData[n]);        
      }
    } else{      
      Nsfg.addGeneralDiscount();
      this.PatchValue(NsGet.invoiceGeneralDiscountsArray().controls[n],iDiscountData);      
    }
  }

  static loadGeneralSurcharges(JSONData: any) {      
    Nsfg.removeAllGeneralSurcharges();
    if (!JSONData.namespace.Invoices.Invoice.InvoiceTotals.GeneralSurcharges || !JSONData.namespace.Invoices.Invoice.InvoiceTotals.GeneralSurcharges.Charge){
      return;
    }
    let iChargeData: any;
    iChargeData = JSONData.namespace.Invoices.Invoice.InvoiceTotals.GeneralSurcharges.Charge;

    let n = 0;      
    if (iChargeData.length != null){        
      for(n = 0; n < iChargeData.length; n++){
        Nsfg.addGeneralCharge();
        this.PatchValue(NsGet.invoiceGeneralSurchargesArray().controls[n],iChargeData[n]);        
      }
    } else{      
      Nsfg.addGeneralCharge();
      this.PatchValue(NsGet.invoiceGeneralSurchargesArray().controls[n],iChargeData);      
    }
  }

  static loadReimbursableExpenses(JSONData: any) {
    Nsfg.removeAllReimbursableExpenses();
    if (!JSONData.namespace.Invoices.Invoice.InvoiceTotals.ReimbursableExpenses || !JSONData.namespace.Invoices.Invoice.InvoiceTotals.ReimbursableExpenses.ReimbursableExpenses){
      return;
    }
    let iReimbursableExpenseData: any;      
    iReimbursableExpenseData = JSONData.namespace.Invoices.Invoice.InvoiceTotals.ReimbursableExpenses.ReimbursableExpenses; 

    let n = 0;      
    if (iReimbursableExpenseData.length != null){
      for(n = 0; n < iReimbursableExpenseData.length; n++){
        Nsfg.addReimbursableExpense();
        this.PatchValue(NsGet.invoiceReimbursableExpensesArray().controls[n], iReimbursableExpenseData[n]);                
      }
    } else{ 
      Nsfg.addReimbursableExpense();  
      this.PatchValue(NsGet.invoiceReimbursableExpensesArray().controls[n], iReimbursableExpenseData);        
    } 
  }

  static PatchValue(controls : any, data : any){
    try{
      if (controls != null && data != null){
        controls.patchValue(data);
      }
    } catch (e){
      console.log('FacturaE. Error controlado. (Patch Value: ' + e + " )"); 
    }
  }
  
}