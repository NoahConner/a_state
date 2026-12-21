import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Arlington, TX: shared city-page template, Arlington text in `ARLINGTON_AUTO`. */
@Component({
  selector: 'app-arlington-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './arlington-tx.scss',
})
export class ArlingtonTx extends AutoCityPage {
  protected readonly ns = 'ARLINGTON_AUTO';
  protected readonly pageRoute = 'arlingtonTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'arlingtonTx'];
  protected readonly schemaId = 'arlington-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/arlington-tx/', es: '/auto-insurance/arlington-tx/' };
}
