import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Arlington, TX: shared city-page template, Arlington text in `ARLINGTON_HOME`. */
@Component({
  selector: 'app-homeowners-arlington-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './arlington-tx.scss',
})
export class HomeownersArlingtonTx extends HomeCityPage {
  protected readonly ns = 'ARLINGTON_HOME';
  protected readonly pageRoute = 'homeownersArlingtonTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersArlingtonTx'];
  protected readonly schemaId = 'arlington-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/arlington-tx/', es: '/homeowners-insurance/arlington-tx/' };
}
