import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Brownsville, TX: shared city-page template, Brownsville text in `BROWNSVILLE_HOME`. */
@Component({
  selector: 'app-homeowners-brownsville-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './brownsville-tx.scss',
})
export class HomeownersBrownsvilleTx extends HomeCityPage {
  protected readonly ns = 'BROWNSVILLE_HOME';
  protected readonly pageRoute = 'homeownersBrownsvilleTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersBrownsvilleTx'];
  protected readonly schemaId = 'brownsville-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/brownsville-tx/', es: '/homeowners-insurance/brownsville-tx/' };
}
