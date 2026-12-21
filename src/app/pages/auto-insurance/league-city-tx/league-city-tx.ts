import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in League City, TX: shared city-page template, League City text in `LEAGUE_CITY_AUTO`. */
@Component({
  selector: 'app-league-city-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './league-city-tx.scss',
})
export class LeagueCityTx extends AutoCityPage {
  protected readonly ns = 'LEAGUE_CITY_AUTO';
  protected readonly pageRoute = 'leagueCityTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'leagueCityTx'];
  protected readonly schemaId = 'league-city-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/league-city-tx/', es: '/auto-insurance/league-city-tx/' };
}
