import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Pasadena, TX, English page only: shared city-page template, text in `PASADENA_HOME`.
 * The Spanish page still uses `pasadena-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-pasadena-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './pasadena-tx-en.scss',
})
export class HomeownersPasadenaTxEn extends HomeCityPage {
  protected readonly ns = 'PASADENA_HOME';
  protected readonly pageRoute = 'homeownersPasadenaTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersPasadenaTx'];
  protected readonly schemaId = 'pasadena-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/pasadena-tx/', es: '/homeowners-insurance/pasadena-tx/' };
}
