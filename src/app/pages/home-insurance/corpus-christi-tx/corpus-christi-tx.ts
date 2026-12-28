import { Component } from '@angular/core';
import { HomeCityPage } from '../city-page/home-city-page';

/** Homeowners Insurance in Corpus Christi, TX: shared city-page template, Corpus Christi text in `CORPUS_CHRISTI_HOME`. */
@Component({
  selector: 'app-homeowners-corpus-christi-tx',
  standalone: false,
  templateUrl: '../city-page/home-city-page.html',
  styleUrl: './corpus-christi-tx.scss',
})
export class HomeownersCorpusChristiTx extends HomeCityPage {
  protected readonly ns = 'CORPUS_CHRISTI_HOME';
  protected readonly pageRoute = 'homeownersCorpusChristiTx';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'homeownersCorpusChristiTx'];
  protected readonly schemaId = 'corpus-christi-home-structured-data';
  readonly langHref = { en: '/es/seguros-de-vivienda/corpus-christi-tx/', es: '/homeowners-insurance/corpus-christi-tx/' };
}
