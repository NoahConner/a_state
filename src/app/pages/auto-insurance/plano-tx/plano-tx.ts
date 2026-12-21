import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Plano, TX: shared city-page template, Plano text in `PLANO_AUTO`. */
@Component({
  selector: 'app-plano-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './plano-tx.scss',
})
export class PlanoTx extends AutoCityPage {
  protected readonly ns = 'PLANO_AUTO';
  protected readonly pageRoute = 'planoTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'planoTx'];
  protected readonly schemaId = 'plano-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/plano-tx/', es: '/auto-insurance/plano-tx/' };
}
