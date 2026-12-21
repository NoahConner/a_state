import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Fort Worth, TX: shared city-page template, Fort Worth text in `FORT_WORTH_AUTO`. */
@Component({
  selector: 'app-fort-worth-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './fort-worth-tx.scss',
})
export class FortWorthTx extends AutoCityPage {
  protected readonly ns = 'FORT_WORTH_AUTO';
  protected readonly pageRoute = 'fortWorthTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'fortWorthTx'];
  protected readonly schemaId = 'fort-worth-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/fort-worth-tx/', es: '/auto-insurance/fort-worth-tx/' };
}
