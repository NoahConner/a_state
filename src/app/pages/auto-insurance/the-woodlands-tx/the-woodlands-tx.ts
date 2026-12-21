import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in The Woodlands, TX: shared city-page template, The Woodlands text in `THE_WOODLANDS_AUTO`. */
@Component({
  selector: 'app-the-woodlands-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './the-woodlands-tx.scss',
})
export class TheWoodlandsTx extends AutoCityPage {
  protected readonly ns = 'THE_WOODLANDS_AUTO';
  protected readonly pageRoute = 'theWoodlandsTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'theWoodlandsTx'];
  protected readonly schemaId = 'the-woodlands-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/the-woodlands-tx/', es: '/auto-insurance/the-woodlands-tx/' };
}
