import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Austin, TX: shared city-page template, Austin text in `AUSTIN_HOME`. */
@Component({
  selector: 'app-homeowners-austin-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './austin-tx.scss',
})
export class HomeownersAustinTx extends HomeCityPage {
  protected readonly ns = 'AUSTIN_HOME';
  protected readonly pageRoute = 'homeownersAustinTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersAustinTx'];
  protected readonly schemaId = 'austin-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/austin-tx/', es: '/homeowners-insurance/austin-tx/' };
}
