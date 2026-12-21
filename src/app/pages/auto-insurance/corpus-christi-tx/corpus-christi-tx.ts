import { Component } from '@angular/core';
import { AutoCityPage } from '../city-page/auto-city-page';

/** Auto Insurance in Corpus Christi, TX: shared city-page template, Corpus Christi text in `CORPUS_CHRISTI_AUTO`. */
@Component({
  selector: 'app-corpus-christi-tx',
  standalone: false,
  templateUrl: '../city-page/auto-city-page.html',
  styleUrl: './corpus-christi-tx.scss',
})
export class CorpusChristiTx extends AutoCityPage {
  protected readonly ns = 'CORPUS_CHRISTI_AUTO';
  protected readonly pageRoute = 'corpusChristiTx';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'corpusChristiTx'];
  protected readonly schemaId = 'corpus-christi-auto-structured-data';
  readonly langHref = { en: '/es/seguros-de-auto/corpus-christi-tx/', es: '/auto-insurance/corpus-christi-tx/' };
}
