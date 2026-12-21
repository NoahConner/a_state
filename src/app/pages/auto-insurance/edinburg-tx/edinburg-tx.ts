import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Edinburg, TX: shared city-page template, Edinburg text in `EDINBURG_AUTO`. */
@Component({
  selector: 'app-edinburg-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './edinburg-tx.scss',
})
export class EdinburgTx extends AutoCityPage {
  protected readonly ns = 'EDINBURG_AUTO';
  protected readonly pageRoute = 'edinburgTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'edinburgTx'];
  protected readonly schemaId = 'edinburg-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/edinburg-tx/', es: '/auto-insurance/edinburg-tx/' };
}
