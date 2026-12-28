import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Lewisville, TX, English page only: shared city-page template, text in `LEWISVILLE_HOME`.
 * The Spanish page still uses `lewisville-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-lewisville-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './lewisville-tx-en.scss',
})
export class HomeownersLewisvilleTxEn extends HomeCityPage {
  protected readonly ns = 'LEWISVILLE_HOME';
  protected readonly pageRoute = 'homeownersLewisvilleTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersLewisvilleTx'];
  protected readonly schemaId = 'lewisville-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/lewisville-tx/', es: '/homeowners-insurance/lewisville-tx/' };
}
