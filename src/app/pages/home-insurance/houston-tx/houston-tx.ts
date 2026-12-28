import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Houston, TX: shared city-page template, Houston text in `HOUSTON_HOME`. */
@Component({
  selector: 'app-homeowners-houston-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './houston-tx.scss',
})
export class HomeownersHoustonTx extends HomeCityPage {
  protected readonly ns = 'HOUSTON_HOME';
  protected readonly pageRoute = 'homeownersHoustonTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersHoustonTx'];
  protected readonly schemaId = 'houston-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/houston-tx/', es: '/homeowners-insurance/houston-tx/' };
}
