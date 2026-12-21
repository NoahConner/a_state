import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Conroe, TX: shared city-page template, Conroe text in `CONROE_AUTO`. */
@Component({
  selector: 'app-conroe-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './conroe-tx.scss',
})
export class ConroeTx extends AutoCityPage {
  protected readonly ns = 'CONROE_AUTO';
  protected readonly pageRoute = 'conroeTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'conroeTx'];
  protected readonly schemaId = 'conroe-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/conroe-tx/', es: '/auto-insurance/conroe-tx/' };
}
