import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Temple, TX: shared city-page template, Temple text in `TEMPLE_AUTO`. */
@Component({
  selector: 'app-temple-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './temple-tx.scss',
})
export class TempleTx extends AutoCityPage {
  protected readonly ns = 'TEMPLE_AUTO';
  protected readonly pageRoute = 'templeTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'templeTx'];
  protected readonly schemaId = 'temple-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/temple-tx/', es: '/auto-insurance/temple-tx/' };
}
