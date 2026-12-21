import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Waco, TX: shared city-page template, Waco text in `WACO_AUTO`. */
@Component({
  selector: 'app-waco-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './waco-tx.scss',
})
export class WacoTx extends AutoCityPage {
  protected readonly ns = 'WACO_AUTO';
  protected readonly pageRoute = 'wacoTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'wacoTx'];
  protected readonly schemaId = 'waco-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/waco-tx/', es: '/auto-insurance/waco-tx/' };
}
