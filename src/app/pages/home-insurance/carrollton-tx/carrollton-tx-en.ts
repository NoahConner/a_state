import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Carrollton, TX, English page only: shared city-page template, text in `CARROLLTON_HOME`.
 * The Spanish page still uses `carrollton-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-carrollton-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './carrollton-tx-en.scss',
})
export class HomeownersCarrolltonTxEn extends HomeCityPage {
  protected readonly ns = 'CARROLLTON_HOME';
  protected readonly pageRoute = 'homeownersCarrolltonTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersCarrolltonTx'];
  protected readonly schemaId = 'carrollton-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/carrollton-tx/', es: '/homeowners-insurance/carrollton-tx/' };
}
