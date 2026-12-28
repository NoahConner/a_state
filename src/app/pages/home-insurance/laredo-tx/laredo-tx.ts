import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Laredo, TX: shared city-page template, Laredo text in `LAREDO_HOME`. */
@Component({
  selector: 'app-homeowners-laredo-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './laredo-tx.scss',
})
export class HomeownersLaredoTx extends HomeCityPage {
  protected readonly ns = 'LAREDO_HOME';
  protected readonly pageRoute = 'homeownersLaredoTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersLaredoTx'];
  protected readonly schemaId = 'laredo-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/laredo-tx/', es: '/homeowners-insurance/laredo-tx/' };
}
