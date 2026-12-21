import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Wichita Falls, TX: shared city-page template, Wichita Falls text in `WICHITA_FALLS_AUTO`. */
@Component({
  selector: 'app-wichita-falls-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './wichita-falls-tx.scss',
})
export class WichitaFallsTx extends AutoCityPage {
  protected readonly ns = 'WICHITA_FALLS_AUTO';
  protected readonly pageRoute = 'wichitaFallsTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'wichitaFallsTx'];
  protected readonly schemaId = 'wichita-falls-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/wichita-falls-tx/', es: '/auto-insurance/wichita-falls-tx/' };
}
