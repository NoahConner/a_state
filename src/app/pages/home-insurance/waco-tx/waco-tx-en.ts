import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Waco, TX, English page only: shared city-page template, text in `WACO_HOME`.
 * The Spanish page still uses `waco-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-waco-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './waco-tx-en.scss',
})
export class HomeownersWacoTxEn extends HomeCityPage {
  protected readonly ns = 'WACO_HOME';
  protected readonly pageRoute = 'homeownersWacoTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersWacoTx'];
  protected readonly schemaId = 'waco-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/waco-tx/', es: '/homeowners-insurance/waco-tx/' };
}
