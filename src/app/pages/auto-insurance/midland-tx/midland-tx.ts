import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Midland, TX: shared city-page template, Midland text in `MIDLAND_AUTO`. */
@Component({
  selector: 'app-midland-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './midland-tx.scss',
})
export class MidlandTx extends AutoCityPage {
  protected readonly ns = 'MIDLAND_AUTO';
  protected readonly pageRoute = 'midlandTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'midlandTx'];
  protected readonly schemaId = 'midland-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/midland-tx/', es: '/auto-insurance/midland-tx/' };
}
