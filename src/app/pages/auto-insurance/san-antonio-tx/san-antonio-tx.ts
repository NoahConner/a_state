import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in San Antonio, TX: shared city-page template, San Antonio text in `SAN_ANTONIO_AUTO`. */
@Component({
  selector: 'app-san-antonio-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './san-antonio-tx.scss',
})
export class SanAntonioTx extends AutoCityPage {
  protected readonly ns = 'SAN_ANTONIO_AUTO';
  protected readonly pageRoute = 'sanAntonioTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'sanAntonioTx'];
  protected readonly schemaId = 'san-antonio-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/san-antonio-tx/', es: '/auto-insurance/san-antonio-tx/' };
}
