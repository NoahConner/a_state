import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in McAllen, TX, English page only: shared city-page template, text in `MCALLEN_HOME`.
 * The Spanish page still uses `mcallen-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-mcallen-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './mcallen-tx-en.scss',
})
export class HomeownersMcallenTxEn extends HomeCityPage {
  protected readonly ns = 'MCALLEN_HOME';
  protected readonly pageRoute = 'homeownersMcallenTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersMcallenTx'];
  protected readonly schemaId = 'mcallen-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/mcallen-tx/', es: '/homeowners-insurance/mcallen-tx/' };
}
