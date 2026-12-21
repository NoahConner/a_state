import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Houston, TX: shared city-page template, Houston text in `HOUSTON_AUTO`. */
@Component({
  selector: 'app-houston-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './houston-tx.scss',
})
export class HoustonTx extends AutoCityPage {
  protected readonly ns = 'HOUSTON_AUTO';
  protected readonly pageRoute = 'houstonTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'houstonTx'];
  protected readonly schemaId = 'houston-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/houston-tx/', es: '/auto-insurance/houston-tx/' };
}
