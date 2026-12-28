import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in McKinney, TX: shared city-page template, McKinney text in `MCKINNEY_HOME`. */
@Component({
  selector: 'app-homeowners-mckinney-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './mckinney-tx.scss',
})
export class HomeownersMckinneyTx extends HomeCityPage {
  protected readonly ns = 'MCKINNEY_HOME';
  protected readonly pageRoute = 'homeownersMckinneyTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersMckinneyTx'];
  protected readonly schemaId = 'mckinney-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/mckinney-tx/', es: '/homeowners-insurance/mckinney-tx/' };
}
