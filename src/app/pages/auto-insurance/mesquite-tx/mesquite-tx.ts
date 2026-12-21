import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Mesquite, TX: shared city-page template, Mesquite text in `MESQUITE_AUTO`. */
@Component({
  selector: 'app-mesquite-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './mesquite-tx.scss',
})
export class MesquiteTx extends AutoCityPage {
  protected readonly ns = 'MESQUITE_AUTO';
  protected readonly pageRoute = 'mesquiteTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'mesquiteTx'];
  protected readonly schemaId = 'mesquite-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/mesquite-tx/', es: '/auto-insurance/mesquite-tx/' };
}
