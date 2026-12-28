import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Garland, TX: shared city-page template, Garland text in `GARLAND_HOME`. */
@Component({
  selector: 'app-homeowners-garland-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './garland-tx.scss',
})
export class HomeownersGarlandTx extends HomeCityPage {
  protected readonly ns = 'GARLAND_HOME';
  protected readonly pageRoute = 'homeownersGarlandTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersGarlandTx'];
  protected readonly schemaId = 'garland-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/garland-tx/', es: '/homeowners-insurance/garland-tx/' };
}
