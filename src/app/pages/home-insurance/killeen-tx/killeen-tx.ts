import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Killeen, TX: shared city-page template, Killeen text in `KILLEEN_HOME`. */
@Component({
  selector: 'app-homeowners-killeen-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './killeen-tx.scss',
})
export class HomeownersKilleenTx extends HomeCityPage {
  protected readonly ns = 'KILLEEN_HOME';
  protected readonly pageRoute = 'homeownersKilleenTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersKilleenTx'];
  protected readonly schemaId = 'killeen-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/killeen-tx/', es: '/homeowners-insurance/killeen-tx/' };
}
