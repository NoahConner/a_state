import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Midland, TX, English page only: shared city-page template, text in `MIDLAND_HOME`.
 * The Spanish page still uses `midland-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-midland-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './midland-tx-en.scss',
})
export class HomeownersMidlandTxEn extends HomeCityPage {
  protected readonly ns = 'MIDLAND_HOME';
  protected readonly pageRoute = 'homeownersMidlandTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersMidlandTx'];
  protected readonly schemaId = 'midland-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/midland-tx/', es: '/homeowners-insurance/midland-tx/' };
}
