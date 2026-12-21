import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Abilene, TX: shared city-page template, Abilene text in `ABILENE_AUTO`. */
@Component({
  selector: 'app-abilene-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './abilene-tx.scss',
})
export class AbileneTx extends AutoCityPage {
  protected readonly ns = 'ABILENE_AUTO';
  protected readonly pageRoute = 'abileneTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'abileneTx'];
  protected readonly schemaId = 'abilene-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/abilene-tx/', es: '/auto-insurance/abilene-tx/' };
}
