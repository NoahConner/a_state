import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Sugar Land, TX: shared city-page template, Sugar Land text in `SUGAR_LAND_AUTO`. */
@Component({
  selector: 'app-sugar-land-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './sugar-land-tx.scss',
})
export class SugarLandTx extends AutoCityPage {
  protected readonly ns = 'SUGAR_LAND_AUTO';
  protected readonly pageRoute = 'sugarLandTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'sugarLandTx'];
  protected readonly schemaId = 'sugar-land-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/sugar-land-tx/', es: '/auto-insurance/sugar-land-tx/' };
}
