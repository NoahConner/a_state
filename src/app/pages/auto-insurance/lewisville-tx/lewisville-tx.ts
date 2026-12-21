import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Lewisville, TX: shared city-page template, Lewisville text in `LEWISVILLE_AUTO`. */
@Component({
  selector: 'app-lewisville-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './lewisville-tx.scss',
})
export class LewisvilleTx extends AutoCityPage {
  protected readonly ns = 'LEWISVILLE_AUTO';
  protected readonly pageRoute = 'lewisvilleTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'lewisvilleTx'];
  protected readonly schemaId = 'lewisville-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/lewisville-tx/', es: '/auto-insurance/lewisville-tx/' };
}
