import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Mesquite, TX, English page only: shared city-page template, text in `MESQUITE_HOME`.
 * The Spanish page still uses `mesquite-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-mesquite-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './mesquite-tx-en.scss',
})
export class HomeownersMesquiteTxEn extends HomeCityPage {
  protected readonly ns = 'MESQUITE_HOME';
  protected readonly pageRoute = 'homeownersMesquiteTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersMesquiteTx'];
  protected readonly schemaId = 'mesquite-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/mesquite-tx/', es: '/homeowners-insurance/mesquite-tx/' };
}
