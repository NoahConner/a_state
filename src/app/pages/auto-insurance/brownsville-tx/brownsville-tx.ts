import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Brownsville, TX: shared city-page template, Brownsville text in `BROWNSVILLE_AUTO`. */
@Component({
  selector: 'app-brownsville-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './brownsville-tx.scss',
})
export class BrownsvilleTx extends AutoCityPage {
  protected readonly ns = 'BROWNSVILLE_AUTO';
  protected readonly pageRoute = 'brownsvilleTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'brownsvilleTx'];
  protected readonly schemaId = 'brownsville-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/brownsville-tx/', es: '/auto-insurance/brownsville-tx/' };
}
