import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Killeen, TX: shared city-page template, Killeen text in `KILLEEN_AUTO`. */
@Component({
  selector: 'app-killeen-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './killeen-tx.scss',
})
export class KilleenTx extends AutoCityPage {
  protected readonly ns = 'KILLEEN_AUTO';
  protected readonly pageRoute = 'killeenTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'killeenTx'];
  protected readonly schemaId = 'killeen-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/killeen-tx/', es: '/auto-insurance/killeen-tx/' };
}
