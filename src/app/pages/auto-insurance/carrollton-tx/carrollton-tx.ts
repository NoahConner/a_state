import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Carrollton, TX: shared city-page template, Carrollton text in `CARROLLTON_AUTO`. */
@Component({
  selector: 'app-carrollton-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './carrollton-tx.scss',
})
export class CarrolltonTx extends AutoCityPage {
  protected readonly ns = 'CARROLLTON_AUTO';
  protected readonly pageRoute = 'carrolltonTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'carrolltonTx'];
  protected readonly schemaId = 'carrollton-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/carrollton-tx/', es: '/auto-insurance/carrollton-tx/' };
}
