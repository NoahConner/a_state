import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in San Angelo, TX: shared city-page template, San Angelo text in `SAN_ANGELO_AUTO`. */
@Component({
  selector: 'app-san-angelo-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './san-angelo-tx.scss',
})
export class SanAngeloTx extends AutoCityPage {
  protected readonly ns = 'SAN_ANGELO_AUTO';
  protected readonly pageRoute = 'sanAngeloTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'sanAngeloTx'];
  protected readonly schemaId = 'san-angelo-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/san-angelo-tx/', es: '/auto-insurance/san-angelo-tx/' };
}
