import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Odessa, TX: shared city-page template, Odessa text in `ODESSA_AUTO`. */
@Component({
  selector: 'app-odessa-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './odessa-tx.scss',
})
export class OdessaTx extends AutoCityPage {
  protected readonly ns = 'ODESSA_AUTO';
  protected readonly pageRoute = 'odessaTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'odessaTx'];
  protected readonly schemaId = 'odessa-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/odessa-tx/', es: '/auto-insurance/odessa-tx/' };
}
