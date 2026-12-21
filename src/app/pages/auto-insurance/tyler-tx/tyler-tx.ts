import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Tyler, TX: shared city-page template, Tyler text in `TYLER_AUTO`. */
@Component({
  selector: 'app-tyler-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './tyler-tx.scss',
})
export class TylerTx extends AutoCityPage {
  protected readonly ns = 'TYLER_AUTO';
  protected readonly pageRoute = 'tylerTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'tylerTx'];
  protected readonly schemaId = 'tyler-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/tyler-tx/', es: '/auto-insurance/tyler-tx/' };
}
