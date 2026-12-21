import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Pearland, TX: shared city-page template, Pearland text in `PEARLAND_AUTO`. */
@Component({
  selector: 'app-pearland-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './pearland-tx.scss',
})
export class PearlandTx extends AutoCityPage {
  protected readonly ns = 'PEARLAND_AUTO';
  protected readonly pageRoute = 'pearlandTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'pearlandTx'];
  protected readonly schemaId = 'pearland-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/pearland-tx/', es: '/auto-insurance/pearland-tx/' };
}
