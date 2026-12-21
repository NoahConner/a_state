import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Richardson, TX: shared city-page template, Richardson text in `RICHARDSON_AUTO`. */
@Component({
  selector: 'app-richardson-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './richardson-tx.scss',
})
export class RichardsonTx extends AutoCityPage {
  protected readonly ns = 'RICHARDSON_AUTO';
  protected readonly pageRoute = 'richardsonTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'richardsonTx'];
  protected readonly schemaId = 'richardson-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/richardson-tx/', es: '/auto-insurance/richardson-tx/' };
}
