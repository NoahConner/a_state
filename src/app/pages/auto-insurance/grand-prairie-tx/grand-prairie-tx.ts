import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Grand Prairie, TX: shared city-page template, Grand Prairie text in `GRAND_PRAIRIE_AUTO`. */
@Component({
  selector: 'app-grand-prairie-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './grand-prairie-tx.scss',
})
export class GrandPrairieTx extends AutoCityPage {
  protected readonly ns = 'GRAND_PRAIRIE_AUTO';
  protected readonly pageRoute = 'grandPrairieTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'grandPrairieTx'];
  protected readonly schemaId = 'grand-prairie-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/grand-prairie-tx/', es: '/auto-insurance/grand-prairie-tx/' };
}
