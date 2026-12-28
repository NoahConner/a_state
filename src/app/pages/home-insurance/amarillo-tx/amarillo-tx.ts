import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Amarillo, TX: shared city-page template, Amarillo text in `AMARILLO_HOME`. */
@Component({
  selector: 'app-homeowners-amarillo-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './amarillo-tx.scss',
})
export class HomeownersAmarilloTx extends HomeCityPage {
  protected readonly ns = 'AMARILLO_HOME';
  protected readonly pageRoute = 'homeownersAmarilloTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersAmarilloTx'];
  protected readonly schemaId = 'amarillo-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/amarillo-tx/', es: '/homeowners-insurance/amarillo-tx/' };
}
