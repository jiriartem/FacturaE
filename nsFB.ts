import { HttpClient } from "@angular/common/http";
import { Component, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { FileHeaderComponent } from "../FileHeader/fileHeader.component";
import { PDFTableComponent } from "../PDFTable/PDFTable.component";
import { MyValidators } from "../Validators/myValidators";
import { NsGet } from "./nsGet";

@Component({
  template: ''
})

//NsFB: FacturaE Namespace FormGroup
export class NsFB {
 
  @ViewChild(FileHeaderComponent) fileHeaderFormGroup: FileHeaderComponent;

  static invoiceFormGroup: FormGroup;  
  static _fb: FormBuilder    

  constructor() {    
  }

  get NsGet() {
    return NsGet;
  }

  static createForm(fb: FormBuilder){      

    NsFB._fb = fb;
    NsFB.invoiceFormGroup = NsFB._fb.group({
      _declaration: {
        _attributes: {
          version: "1.0"
        }
      },
      namespace : NsFB._fb.group({
        FileHeader : NsFB._fb.group({
          SchemaVersion : NsFB._fb.group({
            _text : [null, [Validators.required]]
          }),
          Modality : NsFB._fb.group({
            _text : [null, [Validators.required]]
          }),
          InvoiceIssuerType :  NsFB._fb.group({
            _text : [null, [MyValidators.selectedValueNotAllowed(["EM","TE"])]]
          }),          
          Batch : NsFB._fb.group({
            BatchIdentifier : NsFB._fb.group({
              _text : [null]
            }),
            InvoicesCount : NsFB._fb.group({
              _text : [null]
            }),
            TotalInvoicesAmount : NsFB._fb.group({
              TotalAmount : NsFB._fb.group({
                _text : [null]
              }),
              EquivalentInEuros : NsFB._fb.group({
                _text : [null]
              })
            }),
            TotalOutstandingAmount : NsFB._fb.group({
              TotalAmount : NsFB._fb.group({
                _text : [null]
              }),
              EquivalentInEuros : NsFB._fb.group({
                _text : [null]
              })
            }),
            TotalExecutableAmount : NsFB._fb.group({
              TotalAmount : NsFB._fb.group({
                _text : [null]
              }),
              EquivalentInEuros : NsFB._fb.group({
                _text : [null]
              })
            }),
            InvoiceCurrencyCode :  NsFB._fb.group({
              _text : [null]
            }),
          })          
        }),
        Parties : NsFB._fb.group({              
          SellerParty : NsFB._fb.group({            
            TaxIdentification : NsFB._fb.group({
              PersonTypeCode : NsFB._fb.group({
                _text : [null, [MyValidators.selectedValueNotAllowed(["F","J"])]]
              }),
              ResidenceTypeCode : NsFB._fb.group({
                _text : [null, [MyValidators.selectedValueNotAllowed(["R","U","E"])]]
              }),
              TaxIdentificationNumber : NsFB._fb.group({
                _text : [null, [MyValidators.validateNIF]]
              })
            }),            
            LegalEntity : NsFB._fb.group({
              CorporateName : NsFB._fb.group({
                _text : [null]
              }),
              TradeName : NsFB._fb.group({
                _text : [null]
              }),            
              AddressInSpain : NsFB._fb.group({
                Address : NsFB._fb.group({
                  _text : [null]
                }),
                PostCode : NsFB._fb.group({
                  _text : [null, [MyValidators.validatePostalCode]]
                }),
                Town : NsFB._fb.group({
                  _text : [null]
                }),
                Province : NsFB._fb.group({
                  _text : [null]
                }),
                CountryCode : NsFB._fb.group({
                  _text : [null]
                })
              })      
            }),
            Individual : NsFB._fb.group({
              Name : NsFB._fb.group({
                _text : [null]
              }),
              FirstSurname : NsFB._fb.group({
                _text : [null]
              }),
              SecondSurname : NsFB._fb.group({
                _text : [null]
              }),
              AddressInSpain : NsFB._fb.group({
                Address : NsFB._fb.group({
                  _text : [null]
                }),
                PostCode : NsFB._fb.group({
                  _text : [null, [MyValidators.validatePostalCode]]
                }),
                Town : NsFB._fb.group({
                  _text : [null]
                }),
                Province : NsFB._fb.group({
                  _text : [null]
                }),
                CountryCode : NsFB._fb.group({
                  _text : [null]
                })
              })      
            })            
          }),
          BuyerParty : NsFB._fb.group({            
            TaxIdentification : NsFB._fb.group({
              PersonTypeCode : NsFB._fb.group({
                _text : [null, [MyValidators.selectedValueNotAllowed(["J"])]]
              }),
              ResidenceTypeCode : NsFB._fb.group({
                _text : [null, [MyValidators.selectedValueNotAllowed(["R"])]]
              }),
              TaxIdentificationNumber : NsFB._fb.group({
                _text : [null, [MyValidators.validateNIF]]
              })
            }),
            AdministrativeCentres: NsFB._fb.group({
              AdministrativeCentre : NsFB._fb.array([])              
            }),
            LegalEntity : NsFB._fb.group({
              CorporateName : NsFB._fb.group({
                _text : [null]
              }),              
              AddressInSpain : NsFB._fb.group({
                Address : NsFB._fb.group({
                  _text : [null]
                }),
                PostCode : NsFB._fb.group({
                  _text : [null, [MyValidators.validatePostalCode]]
                }),
                Town : NsFB._fb.group({
                  _text : [null]
                }),
                Province : NsFB._fb.group({
                  _text : [null]
                }),
                CountryCode : NsFB._fb.group({
                  _text : [null]
                })
              })      
            })            
          })         
        }),
        Invoices : NsFB._fb.group({
          Invoice : NsFB._fb.group({
            InvoiceHeader : NsFB._fb.group({
              InvoiceNumber : NsFB._fb.group({
                _text : [null]
              }),
              InvoiceSeriesCode : NsFB._fb.group({
                _text : [null]
              }),
              InvoiceDocumentType : NsFB._fb.group({
                _text : [null]
              }),
              InvoiceClass : NsFB._fb.group({
                _text : [null]
              }),
              Corrective : NsFB._fb.group({
                InvoiceNumber : NsFB._fb.group({
                  _text : [null]
                }),
                InvoiceSeriesCode : NsFB._fb.group({
                  _text : [null]
                }),
                ReasonCode : NsFB._fb.group({
                  _text : [null]
                }),
                ReasonDescription : NsFB._fb.group({
                  _text : [null]
                }),
                CorrectionMethod : NsFB._fb.group({
                  _text : [null]
                }),
                CorrectionMethodDescription : NsFB._fb.group({
                  _text : [null]
                })
              })
            }),
            InvoiceIssueData : NsFB._fb.group({
              IssueDate : NsFB._fb.group({
                _text : [null]
              }),
              OperationDate : NsFB._fb.group({
                _text : [null]
              }),
              PlaceOfIssue : NsFB._fb.group({
                PostCode : NsFB._fb.group({
                  _text : [null]
                }),
                PlaceOfIssueDescription : NsFB._fb.group({
                  _text : [null]
                })
              }),
              InvoicingPeriod : NsFB._fb.group({
                StartDate : NsFB._fb.group({
                  _text : [null]
                }),
                EndDate : NsFB._fb.group({
                  _text : [null]
                })
              }),
              InvoiceCurrencyCode : NsFB._fb.group({
                _text : [null]
              }),
              TaxCurrencyCode : NsFB._fb.group({
                _text : [null]
              }),
              LanguageName : NsFB._fb.group({
                _text : [null]
              }),
              InvoiceDescription : NsFB._fb.group({
                _text : [null]
              })
            }),
            TaxesWithheld : NsFB._fb.group({
              Tax : NsFB._fb.array([])
            }),
            TaxesOutputs : NsFB._fb.group({
              Tax : NsFB._fb.array([])
            }),         
            InvoiceTotals : NsFB._fb.group({
              TotalGrossAmount : NsFB._fb.group({
                _text : [null]
              }),
              GeneralDiscounts : NsFB._fb.group({
                Discount :  NsFB._fb.array([])                
              }),
              GeneralSurcharges : NsFB._fb.group({
                Charge :  NsFB._fb.array([])                
              }),
              TotalGeneralDiscounts: NsFB._fb.group({
                _text : [null]
              }),
              TotalGeneralSurcharges: NsFB._fb.group({
                _text : [null]
              }),
              TotalGrossAmountBeforeTaxes : NsFB._fb.group({
                _text : [null]
              }),
              TotalTaxOutputs : NsFB._fb.group({
                _text : [null]
              }),
              TotalTaxesWithheld : NsFB._fb.group({
                _text : [null]
              }),
              InvoiceTotal : NsFB._fb.group({
                _text : [null]
              }),
              Subsidies : NsFB._fb.group({
                Subsidy : NsFB._fb.group({
                  SubsidyDescription : NsFB._fb.group({
                    _text : [null]
                  }),
                  SubsidyRate : NsFB._fb.group({
                    _text : [null]
                  }),
                  SubsidyAmount : NsFB._fb.group({
                    _text : [null]
                  })
                })
              }),
              PaymentsOnAccount : NsFB._fb.group({
                PaymentOnAccount :  NsFB._fb.array([])       
              }),
              ReimbursableExpenses : NsFB._fb.group({
                ReimbursableExpenses : NsFB._fb.array([])
              }),              
              TotalFinancialExpenses : NsFB._fb.group({
                _text : [null]
              }),
              TotalOutstandingAmount : NsFB._fb.group({
                _text : [null]
              }),
              TotalExecutableAmount : NsFB._fb.group({
                _text : [null]
              }),
              TotalPaymentsOnAccount : NsFB._fb.group({
                _text : [null]
              }),
              TotalReimbursableExpenses : NsFB._fb.group({
                _text : [null]
              })
            }),
            Items : NsFB._fb.group({              
              InvoiceLine : NsFB._fb.array([])
            }),
            PaymentDetails : NsFB._fb.group({
              Installment : NsFB._fb.group({
                InstallmentDueDate : NsFB._fb.group({
                  _text : [null]
                }),
                InstallmentAmount : NsFB._fb.group({
                  _text : [null]
                }),
                PaymentMeans : NsFB._fb.group({
                  _text : [null]
                }),
                AccountToBeCredited : NsFB._fb.group({
                  IBAN : NsFB._fb.group({
                    _text : [null]
                  })
                })
              })
            }),
            AdditionalData : NsFB._fb.group({              
              InvoiceAdditionalInformation : NsFB._fb.group({
                _text : [null]
              })
            })
          })
        })
      })
    });    
  }      

  static newInvoiceLine(): FormGroup {
    return NsFB._fb.group({        
      IssuerContractReference : NsFB._fb.group({
        _text : [null]
      }),
      IssuerTransactionReference : NsFB._fb.group({
        _text : [null]
      }),
      ReceiverContractReference: NsFB._fb.group({
        _text : [null]
      }),
      ReceiverContractDate: NsFB._fb.group({
        _text : [null]
      }),        
      ReceiverTransactionReference : NsFB._fb.group({
        _text : [null]
      }),
      ReceiverTransactionDate: NsFB._fb.group({
        _text : [null]
      }),
      SequenceNumber: NsFB._fb.group({
        _text : [null]
      }),
      DeliveryNotesReferences : NsFB._fb.group({
        DeliveryNote : NsFB._fb.group({
          DeliveryNoteNumber : NsFB._fb.group({
            _text : [null]
          }),
          DeliveryNoteDate : NsFB._fb.group({
            _text : [null]
          })
        })        
      }),     
      ItemDescription : NsFB._fb.group({
        _text : [null]
      }),
      Quantity : NsFB._fb.group({
        _text : [null]
      }),
      UnitOfMeasure : NsFB._fb.group({
        _text : ['01']
      }),
      UnitPriceWithoutTax : NsFB._fb.group({
        _text : [null]
      }),
      TotalCost : NsFB._fb.group({
        _text : [null]
      }),
      DiscountsAndRebates : NsFB._fb.group({
        Discount : NsFB._fb.array([])
      }),
      Charges : NsFB._fb.group({
        Charge : NsFB._fb.array([])
      }),      
      GrossAmount : NsFB._fb.group({
        _text : [null]
      }),
      TaxesWithheld : NsFB._fb.group({
        Tax : NsFB._fb.array([])
      }),
      TaxesOutputs : NsFB._fb.group({
        Tax : NsFB._fb.array([])
      }),
      TransactionDate : NsFB._fb.group({
        _text : [null]
      }),
      ArticleCode : NsFB._fb.group({
        _text : [null]
      })               
    })
  }  

  static newAdministrativeCentre(data : any) : FormGroup {
    let centreCode = [null];
    let name = [null];
    if (data != null){
      centreCode = data.CentreCode;
      name = data.Name;
    }
    
    return NsFB._fb.group({
     CentreCode : NsFB._fb.group({
       _text : centreCode
     }), 
     RoleTypeCode : NsFB._fb.group({
       _text : [null]
     }), 
     Name : NsFB._fb.group({
       _text : name
     }),
     AddressInSpain : NsFB._fb.group({
       Address : NsFB._fb.group({
         _text : [null]
       }),
       PostCode : NsFB._fb.group({
         _text : [null]
       }),
       Town : NsFB._fb.group({
         _text : [null]
       }),
       Province : NsFB._fb.group({
         _text : [null]
       }),
       CountryCode : NsFB._fb.group({
         _text : [null]
       })
     }),
     CentreDescription : NsFB._fb.group({
       _text : [null]
     })
   })
  }  

  static newTax() : FormGroup {
    return NsFB._fb.group({      
      TaxTypeCode : NsFB._fb.group({
        _text : ['01']
      }),
      TaxRate : NsFB._fb.group({
        _text : [null]
      }),
      TaxableBase : NsFB._fb.group({
        TotalAmount : NsFB._fb.group({
          _text : [null]
        })
      }),
      TaxAmount : NsFB._fb.group({
        TotalAmount : NsFB._fb.group({
          _text : [null]
        })
      })
    })
  }

  static newCharge() : FormGroup {
    return NsFB._fb.group({      
      ChargeReason : NsFB._fb.group({
        _text : [null]
      }),
      ChargeRate : NsFB._fb.group({
        _text : [null]
      }),
      ChargeAmount : NsFB._fb.group({
        _text : [null]
      })
    })
  }

  static newDiscount() : FormGroup {
    return NsFB._fb.group({      
      DiscountReason : NsFB._fb.group({
        _text : [null]
      }),
      DiscountRate : NsFB._fb.group({
        _text : [null]
      }),
      DiscountAmount : NsFB._fb.group({
        _text : [null]
      })
    })
  }

  static newPaymentOnAccount() : FormGroup {
    return NsFB._fb.group({
      PaymentOnAccountDate : NsFB._fb.group({
        _text : [null]
      }),
      PaymentOnAccountAmount : NsFB._fb.group({
        _text : [null]
      })
    })
  }
  
  static newReimbursableExpense() : FormGroup {
    return NsFB._fb.group({
      ReimbursableExpensesSellerParty : NsFB._fb.group({
        PersonTypeCode : NsFB._fb.group({
          _text : [null]
        }),
        ResidenceTypeCode : NsFB._fb.group({
          _text : [null]
        }),
        TaxIdentificationNumber : NsFB._fb.group({
          _text : [null]
        })
      }),
      ReimbursableExpensesBuyerParty : NsFB._fb.group({
        PersonTypeCode : NsFB._fb.group({
          _text : [null]
        }),
        ResidenceTypeCode : NsFB._fb.group({
          _text : [null]
        }),
        TaxIdentificationNumber : NsFB._fb.group({
          _text : [null]
        })
      }),
      InvoiceNumber : NsFB._fb.group({
        _text : [null]
      }),
      InvoiceSeriesCode : NsFB._fb.group({
        _text : [null]
      }),
      ReimbursableExpensesAmount : NsFB._fb.group({
        _text : [null]
      })
    })
  }
}
