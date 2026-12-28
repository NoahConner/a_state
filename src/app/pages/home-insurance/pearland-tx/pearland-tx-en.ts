import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Pearland, TX, English page only: shared city-page template, text in `PEARLAND_HOME`.
 * The Spanish page still uses `pearland-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-pearland-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './pearland-tx-en.scss',
})
export class HomeownersPearlandTxEn extends HomeCityPage {
  protected readonly ns = 'PEARLAND_HOME';
  protected readonly pageRoute = 'homeownersPearlandTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersPearlandTx'];
  protected readonly schemaId = 'pearland-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/pearland-tx/', es: '/homeowners-insurance/pearland-tx/' };
}
