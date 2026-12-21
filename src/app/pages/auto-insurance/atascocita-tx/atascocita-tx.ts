import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Atascocita, TX: shared city-page template, Atascocita text in `ATASCOCITA_AUTO`. */
@Component({
  selector: 'app-atascocita-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './atascocita-tx.scss',
})
export class AtascocitaTx extends AutoCityPage {
  protected readonly ns = 'ATASCOCITA_AUTO';
  protected readonly pageRoute = 'atascocitaTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'atascocitaTx'];
  protected readonly schemaId = 'atascocita-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/atascocita-tx/', es: '/auto-insurance/atascocita-tx/' };
}
