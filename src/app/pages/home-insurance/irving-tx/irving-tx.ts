import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Irving, TX: shared city-page template, Irving text in `IRVING_HOME`. */
@Component({
  selector: 'app-homeowners-irving-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './irving-tx.scss',
})
export class HomeownersIrvingTx extends HomeCityPage {
  protected readonly ns = 'IRVING_HOME';
  protected readonly pageRoute = 'homeownersIrvingTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersIrvingTx'];
  protected readonly schemaId = 'irving-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/irving-tx/', es: '/homeowners-insurance/irving-tx/' };
}
