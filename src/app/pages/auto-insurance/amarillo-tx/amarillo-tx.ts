import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Amarillo, TX: shared city-page template, Amarillo text in `AMARILLO_AUTO`. */
@Component({
  selector: 'app-amarillo-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './amarillo-tx.scss',
})
export class AmarilloTx extends AutoCityPage {
  protected readonly ns = 'AMARILLO_AUTO';
  protected readonly pageRoute = 'amarilloTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'amarilloTx'];
  protected readonly schemaId = 'amarillo-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/amarillo-tx/', es: '/auto-insurance/amarillo-tx/' };
}
