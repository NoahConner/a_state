import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in College Station, TX: shared city-page template, College Station text in `COLLEGE_STATION_AUTO`. */
@Component({
  selector: 'app-college-station-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './college-station-tx.scss',
})
export class CollegeStationTx extends AutoCityPage {
  protected readonly ns = 'COLLEGE_STATION_AUTO';
  protected readonly pageRoute = 'collegeStationTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'collegeStationTx'];
  protected readonly schemaId = 'college-station-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/college-station-tx/', es: '/auto-insurance/college-station-tx/' };
}
