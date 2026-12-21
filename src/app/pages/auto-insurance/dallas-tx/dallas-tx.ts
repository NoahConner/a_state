import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Dallas, TX: shared city-page template, Dallas text in `DALLAS_AUTO`. */
@Component({
  selector: 'app-dallas-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './dallas-tx.scss',
})
export class DallasTx extends AutoCityPage {
  protected readonly ns = 'DALLAS_AUTO';
  protected readonly pageRoute = 'dallasTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'dallasTx'];
  protected readonly schemaId = 'dallas-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/dallas-tx/', es: '/auto-insurance/dallas-tx/' };
}
