import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Frisco, TX: shared city-page template, Frisco text in `FRISCO_AUTO`. */
@Component({
  selector: 'app-frisco-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './frisco-tx.scss',
})
export class FriscoTx extends AutoCityPage {
  protected readonly ns = 'FRISCO_AUTO';
  protected readonly pageRoute = 'friscoTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'friscoTx'];
  protected readonly schemaId = 'frisco-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/frisco-tx/', es: '/auto-insurance/frisco-tx/' };
}
