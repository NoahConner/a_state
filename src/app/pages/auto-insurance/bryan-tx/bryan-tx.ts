import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Bryan, TX: shared city-page template, Bryan text in `BRYAN_AUTO`. */
@Component({
  selector: 'app-bryan-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './bryan-tx.scss',
})
export class BryanTx extends AutoCityPage {
  protected readonly ns = 'BRYAN_AUTO';
  protected readonly pageRoute = 'bryanTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'bryanTx'];
  protected readonly schemaId = 'bryan-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/bryan-tx/', es: '/auto-insurance/bryan-tx/' };
}
