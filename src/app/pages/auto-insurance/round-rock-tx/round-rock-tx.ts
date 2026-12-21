import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Round Rock, TX: shared city-page template, Round Rock text in `ROUND_ROCK_AUTO`. */
@Component({
  selector: 'app-round-rock-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './round-rock-tx.scss',
})
export class RoundRockTx extends AutoCityPage {
  protected readonly ns = 'ROUND_ROCK_AUTO';
  protected readonly pageRoute = 'roundRockTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'roundRockTx'];
  protected readonly schemaId = 'round-rock-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/round-rock-tx/', es: '/auto-insurance/round-rock-tx/' };
}
