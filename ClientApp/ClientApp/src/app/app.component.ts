import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'app';

  constructor(
    public translate: TranslateService
  ) {
    translate.addLangs(['es', 'eu']);
    translate.setDefaultLang('es');    
  }

  switchLang(lang: string) {
    this.translate.use(lang);
  }
}

