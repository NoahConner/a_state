import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in San Antonio, TX: shared city-page template, San Antonio text in `SAN_ANTONIO_HOME`. */
@Component({
  selector: 'app-homeowners-san-antonio-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './san-antonio-tx.scss',
})
export class HomeownersSanAntonioTx extends HomeCityPage {
  protected readonly ns = 'SAN_ANTONIO_HOME';
  protected readonly pageRoute = 'homeownersSanAntonioTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersSanAntonioTx'];
  protected readonly schemaId = 'san-antonio-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/san-antonio-tx/', es: '/homeowners-insurance/san-antonio-tx/' };
}
