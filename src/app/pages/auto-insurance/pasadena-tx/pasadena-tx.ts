import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Pasadena, TX: shared city-page template, Pasadena text in `PASADENA_AUTO`. */
@Component({
  selector: 'app-pasadena-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './pasadena-tx.scss',
})
export class PasadenaTx extends AutoCityPage {
  protected readonly ns = 'PASADENA_AUTO';
  protected readonly pageRoute = 'pasadenaTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'pasadenaTx'];
  protected readonly schemaId = 'pasadena-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/pasadena-tx/', es: '/auto-insurance/pasadena-tx/' };
}
