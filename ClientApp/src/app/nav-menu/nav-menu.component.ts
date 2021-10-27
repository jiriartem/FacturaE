import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-nav-menu',
  templateUrl: './nav-menu.component.html',
  styleUrls: ['./nav-menu.component.css']
})
export class NavMenuComponent {
  isExpanded = false;

  collapse() {
    this.isExpanded = false;
  }

  toggle() {
    this.isExpanded = !this.isExpanded;
  }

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
