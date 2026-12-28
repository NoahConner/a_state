import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Grand Prairie, TX: shared city-page template, Grand Prairie text in `GRAND_PRAIRIE_HOME`. */
@Component({
  selector: 'app-homeowners-grand-prairie-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './grand-prairie-tx.scss',
})
export class HomeownersGrandPrairieTx extends HomeCityPage {
  protected readonly ns = 'GRAND_PRAIRIE_HOME';
  protected readonly pageRoute = 'homeownersGrandPrairieTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersGrandPrairieTx'];
  protected readonly schemaId = 'grand-prairie-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/grand-prairie-tx/', es: '/homeowners-insurance/grand-prairie-tx/' };
}
