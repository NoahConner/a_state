import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in El Paso, TX: shared city-page template, El Paso text in `EL_PASO_HOME`. */
@Component({
  selector: 'app-homeowners-el-paso-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './el-paso-tx.scss',
})
export class HomeownersElPasoTx extends HomeCityPage {
  protected readonly ns = 'EL_PASO_HOME';
  protected readonly pageRoute = 'homeownersElPasoTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersElPasoTx'];
  protected readonly schemaId = 'el-paso-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/el-paso-tx/', es: '/homeowners-insurance/el-paso-tx/' };
}
