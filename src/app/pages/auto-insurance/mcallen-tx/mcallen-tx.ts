import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in McAllen, TX: shared city-page template, McAllen text in `MCALLEN_AUTO`. */
@Component({
  selector: 'app-mcallen-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './mcallen-tx.scss',
})
export class McallenTx extends AutoCityPage {
  protected readonly ns = 'MCALLEN_AUTO';
  protected readonly pageRoute = 'mcallenTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'mcallenTx'];
  protected readonly schemaId = 'mcallen-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/mcallen-tx/', es: '/auto-insurance/mcallen-tx/' };
}
