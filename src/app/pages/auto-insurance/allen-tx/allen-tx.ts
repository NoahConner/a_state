import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Allen, TX: shared city-page template, Allen text in `ALLEN_AUTO`. */
@Component({
  selector: 'app-allen-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './allen-tx.scss',
})
export class AllenTx extends AutoCityPage {
  protected readonly ns = 'ALLEN_AUTO';
  protected readonly pageRoute = 'allenTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'allenTx'];
  protected readonly schemaId = 'allen-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/allen-tx/', es: '/auto-insurance/allen-tx/' };
}
