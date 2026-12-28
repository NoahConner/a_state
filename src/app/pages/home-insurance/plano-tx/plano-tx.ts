import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Plano, TX: shared city-page template, Plano text in `PLANO_HOME`. */
@Component({
  selector: 'app-homeowners-plano-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './plano-tx.scss',
})
export class HomeownersPlanoTx extends HomeCityPage {
  protected readonly ns = 'PLANO_HOME';
  protected readonly pageRoute = 'homeownersPlanoTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersPlanoTx'];
  protected readonly schemaId = 'plano-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/plano-tx/', es: '/homeowners-insurance/plano-tx/' };
}
