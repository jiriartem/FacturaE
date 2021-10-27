import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { NavMenuComponent } from './nav-menu/nav-menu.component';
import { HomeComponent } from './home/home.component';
import { CounterComponent } from './counter/counter.component';
import { FetchDataComponent } from './fetch-data/fetch-data.component';
import { ImportInvoiceXMLComponent } from './import-invoice-xml/import-invoice-xml.component';

import { UploadDataComponent } from './upload-data/upload-data.component';
import { UploadFileComponent } from './upload-data/components/upload-file/upload-file.component';
import { ReactiveFormsModule } from '@angular/forms';
import { DataResumeComponent } from './upload-data/components/data-resume/data-resume.component';
import { SuccessComponent } from './upload-data/components/success/success.component';
import { ErrorComponent } from './upload-data/components/error/error.component';

import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

/*< Ng -Wizard*/
import { NgWizardModule, NgWizardConfig, THEME } from 'ng-wizard';

const ngWizardConfig: NgWizardConfig = {
  theme: THEME.default
};
/* Ng -Wizard >*/

@NgModule({
  declarations: [
    AppComponent,
    NavMenuComponent,
    HomeComponent,
    CounterComponent,
    FetchDataComponent,
    ImportInvoiceXMLComponent,
    UploadDataComponent,
    UploadFileComponent,
    DataResumeComponent,
    SuccessComponent,
    ErrorComponent
  ],
  imports: [
    BrowserModule.withServerTransition({ appId: 'ng-cli-universal' }),
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot([
    { path: '', component: HomeComponent, pathMatch: 'full' },
    { path: 'counter', component: CounterComponent },
    { path: 'fetch-data', component: FetchDataComponent },
    { path: 'import-invoice-xml', component: ImportInvoiceXMLComponent },
    ],    { relativeLinkResolution: 'legacy' }),
    ReactiveFormsModule,
    NgbModule
    ,NgWizardModule.forRoot(ngWizardConfig)
    ,TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: httpTranslateLoader,
        deps: [HttpClient]
      }
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

// AOT compilation support
export function httpTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http);
}