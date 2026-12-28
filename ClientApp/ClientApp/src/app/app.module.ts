import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { ShareService } from './share.service';
import { NgxSoapModule } from 'ngx-soap';
import { NgxMaskModule } from 'ngx-mask';
import { CurrencyMaskInputMode, NgxCurrencyModule } from "ngx-currency";
import { NgxBootstrapIconsModule, allIcons } from 'ngx-bootstrap-icons';

import { AppComponent } from './app.component';
import { NavMenuComponent } from './nav-menu/nav-menu.component';
import { HomeComponent } from './home/home.component';
import { NewFacturaEComponent } from './NewFacturaE/new-facturae.component';
import { FileHeaderComponent } from './FileHeader/fileHeader.component';
import { PartiesComponent } from './Parties/parties.component';
import { InvoicesComponent } from './Invoices/Invoices.component';
import { PrintToPDFComponent } from './PrintToPDF/printToPDF.component';
import { PDFTableComponent } from './PDFTable/PDFTable.component';
import { EndExportComponent } from './EndExport/endExport.component';
import { AddressInSpainComponent } from './AddressInSpain/addressInSpain.component';
import { TaxableBaseComponent } from './Shared/Tax/TaxableBase/taxableBase.component';
import { TaxAmountComponent } from './Shared/Tax/TaxAmount/taxAmount.component';
import { TaxRateComponent } from './Shared/Tax/TaxRate/taxRate.component';
import { TaxTypeCodeComponent } from './Shared/Tax/TaxTypeCode/taxTypeCode.component';
import { InvoiceHeaderComponent } from './Invoices/Invoice/InvoiceHeader/invoiceHeader.component';
import { InvoiceIssueDataComponent } from './Invoices/Invoice/InvoiceIssueData/invoiceIssueData.component';
import { InvoiceTotalsComponent } from './Invoices/Invoice/InvoiceTotals/invoiceTotals.component';
import { ItemsComponent } from './Invoices/Invoice/Items/items.component';
import { BatchComponent } from './FileHeader/Batch/batch.component';
import { SellerPartyComponent } from './Parties/SellerParty/sellerParty.component';
import { BuyerPartyComponent } from './Parties/BuyerParty/buyerParty.component';
import { IndividualComponent } from './Parties/Shared/Individual/individual.component';
import { LegalEntityComponent } from './Parties/Shared/LegalEntity/legalEntity.component';
import { TaxIdentificationComponent } from './Shared/TaxIdentification/taxIdentification.component';
import { AdministrativeCentresComponent } from './Parties/Shared/AdministrativeCentres/administrativeCentres';
import { CorrectiveComponent } from './Invoices/Invoice/InvoiceHeader/Corrective/corrective.component';
import { ReasonCodeComponent } from './Invoices/Invoice/InvoiceHeader/Corrective/ReasonCode/reasonCode.component';
import { CorrectionMethodComponent } from './Invoices/Invoice/InvoiceHeader/Corrective/CorrectionMethod/correctionMethod.component';
import { TaxesComponent } from './Invoices/Invoice/Taxes/taxes.component';
import { ItemTaxesComponent } from './Invoices/Invoice/Items/Taxes/itemTaxes.component';
import { TaxComponent } from './Shared/Tax/tax.component';
import { DiscountsComponent } from './Invoices/Invoice/Items/DiscountsAndRebates/discounts.component';
import { ChargesComponent } from './Invoices/Invoice/Items/Charges/charges.component';
import { ItemsOptionalComponent } from './Invoices/Invoice/Items/ItemsOptional/itemsOptional.component';
import { GeneralDiscountsComponent } from './Invoices/Invoice/InvoiceTotals/GeneralDiscounts/generalDiscounts.component';
import { ReimbursableExpensesComponent } from './Invoices/Invoice/InvoiceTotals/ReimbursableExpenses/reimbursableExpenses.component';
import { GeneralSurchargesComponent } from './Invoices/Invoice/InvoiceTotals/GeneralSurcharges/generalSurcharges.component';
import { PaymentsOnAccountComponent } from './Invoices/Invoice/InvoiceTotals/PaymentsOnAccount/paymentsOnAccount.component';


export const customCurrencyMaskConfig = {
  align: 'right',
  allowNegative: true,
  allowZero: true,
  decimal: ',',
  precision: 2,
  prefix: '€',
  suffix: '',
  thousands: '.',
  nullable: true,
  min: null,
  max: null,
  inputMode: CurrencyMaskInputMode.NATURAL
};

@NgModule({
  declarations: [
    AppComponent,
    NavMenuComponent,
    HomeComponent,
    NewFacturaEComponent,
    FileHeaderComponent,
    PartiesComponent,
    InvoicesComponent,
    PrintToPDFComponent,
    PDFTableComponent,
    EndExportComponent,
    AddressInSpainComponent,
    TaxableBaseComponent,
    TaxAmountComponent,
    TaxRateComponent,
    TaxTypeCodeComponent,
    InvoiceHeaderComponent,
    InvoiceIssueDataComponent,
    InvoiceTotalsComponent,
    ItemsComponent,
    BatchComponent,
    SellerPartyComponent,
    BuyerPartyComponent,
    IndividualComponent,
    LegalEntityComponent,
    TaxIdentificationComponent,
    AdministrativeCentresComponent,
    CorrectiveComponent,
    ReasonCodeComponent,
    CorrectionMethodComponent,
    ItemTaxesComponent,
    TaxesComponent,
    TaxComponent,
    DiscountsComponent,
    ChargesComponent,
    ItemsOptionalComponent,
    GeneralDiscountsComponent,
    ReimbursableExpensesComponent,
    GeneralSurchargesComponent,
    PaymentsOnAccountComponent
  ],
  imports: [
    BrowserModule.withServerTransition({ appId: 'ng-cli-universal' }),
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot([
        { path: '', component: HomeComponent, pathMatch: 'full' },
      ],
        { relativeLinkResolution: 'legacy' }
      ),
    NgbModule    
    ,ReactiveFormsModule
    ,TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: httpTranslateLoader,
        deps: [HttpClient]
      }
    })
    ,NgxSoapModule,
    NgxMaskModule.forRoot(),
    NgxCurrencyModule.forRoot(customCurrencyMaskConfig),
    NgxBootstrapIconsModule.pick(allIcons)
  ],
  providers: [
    ShareService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

// AOT compilation support
export function httpTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, "./assets/i18n/");
}