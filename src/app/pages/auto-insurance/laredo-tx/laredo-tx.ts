import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Laredo, TX: shared city-page template, Laredo text in `LAREDO_AUTO`. */
@Component({
  selector: 'app-laredo-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './laredo-tx.scss',
})
export class LaredoTx extends AutoCityPage {
  protected readonly ns = 'LAREDO_AUTO';
  protected readonly pageRoute = 'laredoTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'laredoTx'];
  protected readonly schemaId = 'laredo-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/laredo-tx/', es: '/auto-insurance/laredo-tx/' };
}
