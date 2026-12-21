import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Baytown, TX: shared city-page template, Baytown text in `BAYTOWN_AUTO`. */
@Component({
  selector: 'app-baytown-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './baytown-tx.scss',
})
export class BaytownTx extends AutoCityPage {
  protected readonly ns = 'BAYTOWN_AUTO';
  protected readonly pageRoute = 'baytownTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'baytownTx'];
  protected readonly schemaId = 'baytown-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/baytown-tx/', es: '/auto-insurance/baytown-tx/' };
}
