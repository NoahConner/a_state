import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Denton, TX: shared city-page template, Denton text in `DENTON_AUTO`. */
@Component({
  selector: 'app-denton-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './denton-tx.scss',
})
export class DentonTx extends AutoCityPage {
  protected readonly ns = 'DENTON_AUTO';
  protected readonly pageRoute = 'dentonTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'dentonTx'];
  protected readonly schemaId = 'denton-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/denton-tx/', es: '/auto-insurance/denton-tx/' };
}
