import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Beaumont, TX: shared city-page template, Beaumont text in `BEAUMONT_AUTO`. */
@Component({
  selector: 'app-beaumont-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './beaumont-tx.scss',
})
export class BeaumontTx extends AutoCityPage {
  protected readonly ns = 'BEAUMONT_AUTO';
  protected readonly pageRoute = 'beaumontTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'beaumontTx'];
  protected readonly schemaId = 'beaumont-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/beaumont-tx/', es: '/auto-insurance/beaumont-tx/' };
}
