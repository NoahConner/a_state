import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Round Rock, TX, English page only: shared city-page template, text in `ROUND_ROCK_HOME`.
 * The Spanish page still uses `round-rock-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-round-rock-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './round-rock-tx-en.scss',
})
export class HomeownersRoundRockTxEn extends HomeCityPage {
  protected readonly ns = 'ROUND_ROCK_HOME';
  protected readonly pageRoute = 'homeownersRoundRockTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersRoundRockTx'];
  protected readonly schemaId = 'round-rock-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/round-rock-tx/', es: '/homeowners-insurance/round-rock-tx/' };
}
