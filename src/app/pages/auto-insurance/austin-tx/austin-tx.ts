import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Austin, TX: shared city-page template, Austin text in `AUSTIN_AUTO`. */
@Component({
  selector: 'app-austin-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './austin-tx.scss',
})
export class AustinTx extends AutoCityPage {
  protected readonly ns = 'AUSTIN_AUTO';
  protected readonly pageRoute = 'austinTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'austinTx'];
  protected readonly schemaId = 'austin-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/austin-tx/', es: '/auto-insurance/austin-tx/' };
}
