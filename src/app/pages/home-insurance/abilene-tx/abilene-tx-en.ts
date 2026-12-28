import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/**
 * Homeowners Insurance in Abilene, TX, English page only: shared city-page template, text in `ABILENE_HOME`.
 * The Spanish page still uses `abilene-tx.ts` until its new doc is ready.
 */
@Component({
  selector: 'app-homeowners-abilene-tx-en',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './abilene-tx-en.scss',
})
export class HomeownersAbileneTxEn extends HomeCityPage {
  protected readonly ns = 'ABILENE_HOME';
  protected readonly pageRoute = 'homeownersAbileneTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersAbileneTx'];
  protected readonly schemaId = 'abilene-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/abilene-tx/', es: '/homeowners-insurance/abilene-tx/' };
}
