import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Mission, TX: shared city-page template, Mission text in `MISSION_AUTO`. */
@Component({
  selector: 'app-mission-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './mission-tx.scss',
})
export class MissionTx extends AutoCityPage {
  protected readonly ns = 'MISSION_AUTO';
  protected readonly pageRoute = 'missionTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'missionTx'];
  protected readonly schemaId = 'mission-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/mission-tx/', es: '/auto-insurance/mission-tx/' };
}
