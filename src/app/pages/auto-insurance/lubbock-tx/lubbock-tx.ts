import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Lubbock, TX: shared city-page template, Lubbock text in `LUBBOCK_AUTO`. */
@Component({
  selector: 'app-lubbock-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './lubbock-tx.scss',
})
export class LubbockTx extends AutoCityPage {
  protected readonly ns = 'LUBBOCK_AUTO';
  protected readonly pageRoute = 'lubbockTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'lubbockTx'];
  protected readonly schemaId = 'lubbock-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/lubbock-tx/', es: '/auto-insurance/lubbock-tx/' };
}
