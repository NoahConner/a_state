import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Lubbock, TX: shared city-page template, Lubbock text in `LUBBOCK_HOME`. */
@Component({
  selector: 'app-homeowners-lubbock-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './lubbock-tx.scss',
})
export class HomeownersLubbockTx extends HomeCityPage {
  protected readonly ns = 'LUBBOCK_HOME';
  protected readonly pageRoute = 'homeownersLubbockTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersLubbockTx'];
  protected readonly schemaId = 'lubbock-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/lubbock-tx/', es: '/homeowners-insurance/lubbock-tx/' };
}
