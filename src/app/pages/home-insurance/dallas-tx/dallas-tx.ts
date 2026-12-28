import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Dallas, TX: shared city-page template, Dallas text in `DALLAS_HOME`. */
@Component({
  selector: 'app-homeowners-dallas-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './dallas-tx.scss',
})
export class HomeownersDallasTx extends HomeCityPage {
  protected readonly ns = 'DALLAS_HOME';
  protected readonly pageRoute = 'homeownersDallasTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersDallasTx'];
  protected readonly schemaId = 'dallas-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/dallas-tx/', es: '/homeowners-insurance/dallas-tx/' };
}
