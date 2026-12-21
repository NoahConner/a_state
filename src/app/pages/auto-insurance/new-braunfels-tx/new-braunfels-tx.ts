import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in New Braunfels, TX: shared city-page template, New Braunfels text in `NEW_BRAUNFELS_AUTO`. */
@Component({
  selector: 'app-new-braunfels-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './new-braunfels-tx.scss',
})
export class NewBraunfelsTx extends AutoCityPage {
  protected readonly ns = 'NEW_BRAUNFELS_AUTO';
  protected readonly pageRoute = 'newBraunfelsTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'newBraunfelsTx'];
  protected readonly schemaId = 'new-braunfels-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/new-braunfels-tx/', es: '/auto-insurance/new-braunfels-tx/' };
}
