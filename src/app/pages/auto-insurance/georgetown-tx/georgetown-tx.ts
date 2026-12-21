import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Georgetown, TX: shared city-page template, Georgetown text in `GEORGETOWN_AUTO`. */
@Component({
  selector: 'app-georgetown-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './georgetown-tx.scss',
})
export class GeorgetownTx extends AutoCityPage {
  protected readonly ns = 'GEORGETOWN_AUTO';
  protected readonly pageRoute = 'georgetownTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'georgetownTx'];
  protected readonly schemaId = 'georgetown-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/georgetown-tx/', es: '/auto-insurance/georgetown-tx/' };
}
