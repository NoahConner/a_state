import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Frisco, TX: shared city-page template, Frisco text in `FRISCO_HOME`. */
@Component({
  selector: 'app-homeowners-frisco-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './frisco-tx.scss',
})
export class HomeownersFriscoTx extends HomeCityPage {
  protected readonly ns = 'FRISCO_HOME';
  protected readonly pageRoute = 'homeownersFriscoTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersFriscoTx'];
  protected readonly schemaId = 'frisco-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/frisco-tx/', es: '/homeowners-insurance/frisco-tx/' };
}
