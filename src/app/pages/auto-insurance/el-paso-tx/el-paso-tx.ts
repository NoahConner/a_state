import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in El Paso, TX: shared city-page template, El Paso text in `EL_PASO_AUTO`. */
@Component({
  selector: 'app-el-paso-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './el-paso-tx.scss',
})
export class ElPasoTx extends AutoCityPage {
  protected readonly ns = 'EL_PASO_AUTO';
  protected readonly pageRoute = 'elPasoTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'elPasoTx'];
  protected readonly schemaId = 'el-paso-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/el-paso-tx/', es: '/auto-insurance/el-paso-tx/' };
}
