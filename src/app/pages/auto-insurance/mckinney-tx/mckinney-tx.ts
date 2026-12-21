import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in McKinney, TX: shared city-page template, McKinney text in `MCKINNEY_AUTO`. */
@Component({
  selector: 'app-mckinney-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './mckinney-tx.scss',
})
export class MckinneyTx extends AutoCityPage {
  protected readonly ns = 'MCKINNEY_AUTO';
  protected readonly pageRoute = 'mckinneyTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'mckinneyTx'];
  protected readonly schemaId = 'mckinney-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/mckinney-tx/', es: '/auto-insurance/mckinney-tx/' };
}
