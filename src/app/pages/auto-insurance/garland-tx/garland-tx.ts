import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Garland, TX: shared city-page template, Garland text in `GARLAND_AUTO`. */
@Component({
  selector: 'app-garland-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './garland-tx.scss',
})
export class GarlandTx extends AutoCityPage {
  protected readonly ns = 'GARLAND_AUTO';
  protected readonly pageRoute = 'garlandTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'garlandTx'];
  protected readonly schemaId = 'garland-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/garland-tx/', es: '/auto-insurance/garland-tx/' };
}
