import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Denton, TX: shared city-page template, Denton text in `DENTON_HOME`. */
@Component({
  selector: 'app-homeowners-denton-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './denton-tx.scss',
})
export class HomeownersDentonTx extends HomeCityPage {
  protected readonly ns = 'DENTON_HOME';
  protected readonly pageRoute = 'homeownersDentonTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersDentonTx'];
  protected readonly schemaId = 'denton-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/denton-tx/', es: '/homeowners-insurance/denton-tx/' };
}
