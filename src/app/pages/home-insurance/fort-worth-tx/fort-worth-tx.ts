import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Fort Worth, TX: shared city-page template, Fort Worth text in `FORT_WORTH_HOME`. */
@Component({
  selector: 'app-homeowners-fort-worth-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './fort-worth-tx.scss',
})
export class HomeownersFortWorthTx extends HomeCityPage {
  protected readonly ns = 'FORT_WORTH_HOME';
  protected readonly pageRoute = 'homeownersFortWorthTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersFortWorthTx'];
  protected readonly schemaId = 'fort-worth-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/fort-worth-tx/', es: '/homeowners-insurance/fort-worth-tx/' };
}
