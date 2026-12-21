import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Irving, TX: shared city-page template, Irving text in `IRVING_AUTO`. */
@Component({
  selector: 'app-irving-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './irving-tx.scss',
})
export class IrvingTx extends AutoCityPage {
  protected readonly ns = 'IRVING_AUTO';
  protected readonly pageRoute = 'irvingTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'irvingTx'];
  protected readonly schemaId = 'irving-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/irving-tx/', es: '/auto-insurance/irving-tx/' };
}
