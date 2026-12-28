import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Nsfg } from 'src/app/Namespace/nsFG';
import { NsGet } from 'src/app/Namespace/nsGet';

@Component({
  selector: 'taxIdentification',
  templateUrl: './taxIdentification.component.html'
})

export class TaxIdentificationComponent implements OnInit {      
  @Input() formGroupName: string;
  @Input() party: string;
  @Input() reimbursableExpense: number;
  @Output('tooglePersonTyeCode') personTypeCodeEvent = new EventEmitter();

  partyPersonTypeCode: any;
  residenceTypeCode : any;
  roleTypeCode : any;
  
  taxIdentificationFormGroup : FormGroup;

  constructor() {}
  
  get Nsfg() {
    return Nsfg;
  }

  get TI() {
    return TaxIdentificationComponent;
  }

  get NsGet() {
    return NsGet;
  }  

  hideOption() : boolean{
    switch(this.party) { 
      case "PartiesBuyerParty": {         
        return true;      
      }
      case "PartiesSellerParty": {        
        return false;
      }
      case "ReimbursableExpensesBuyerParty": {         
        return false;
      }
      case "ReimbursableExpensesSellerParty": {  
        return false;       
      }
      default: { 
        return false;
      } 
    }          
  }

  hideHeader() : boolean{
    switch(this.party) { 
      case "PartiesBuyerParty": {         
        return false;      
      }
      case "PartiesSellerParty": {        
        return false;
      }
      case "ReimbursableExpensesBuyerParty": {         
        return true;
      }
      case "ReimbursableExpensesSellerParty": {  
        return true;       
      }
      default: { 
        return false;
      } 
    }          
  }

  changePersonTypeCode(){
    switch(this.party) { 
      case "PartiesBuyerParty": {         
        this.personTypeCodeEvent.emit(this.partyPersonTypeCode);//emits the data to the parent       
        break; 
      }
      case "PartiesSellerParty": {        
        this.personTypeCodeEvent.emit(this.partyPersonTypeCode);//emits the data to the parent
        break; 
      }
      case "ReimbursableExpensesBuyerParty": {         
        break; 
      }
      case "ReimbursableExpensesSellerParty": {         
        break; 
      }
      default: { 
        break;
      } 
    }         
  }

  ngOnInit(): void {
    switch(this.party) { 
      case "PartiesBuyerParty": {         
        this.taxIdentificationFormGroup = NsGet.buyerTaxIdentification as FormGroup;
        NsGet.buyerPartyTaxIdentification.get('PersonTypeCode._text').valueChanges.subscribe(selectedValue => {
          this.changePersonTypeCode()
        })             
        break; 
      }
      case "PartiesSellerParty": {        
        this.taxIdentificationFormGroup = NsGet.sellerTaxIdentification as FormGroup;
        NsGet.sellerPartyTaxIdentification.get('PersonTypeCode._text').valueChanges.subscribe(selectedValue => {
          this.changePersonTypeCode()
        }) 
        break; 
      }
      case "ReimbursableExpensesBuyerParty": { 
        this.taxIdentificationFormGroup = NsGet.reimbursableExpenseBuyerPartyTaxIdentification(this.reimbursableExpense) as FormGroup;
        break; 
      }
      case "ReimbursableExpensesSellerParty": { 
        this.taxIdentificationFormGroup = NsGet.reimbursableExpenseSellerPartyTaxIdentification(this.reimbursableExpense) as FormGroup;
        break; 
      }
      default: { 
        break;
      } 
    }    
  }    
}
