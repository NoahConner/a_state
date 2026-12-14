import { Component } from '@angular/core';
import { MEDIGAP_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-medicare-supplement-insurance',
  standalone: false,
  templateUrl: './medicare-supplement-insurance.html',
  styleUrl: './medicare-supplement-insurance.scss',
})
export class MedicareSupplementInsurance extends AutoContentPage {
  protected readonly ns = 'MEDIGAP_PAGE';
  protected readonly pageRoute = 'medicareSupplementInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance', 'medicareSupplementInsurance'];
  protected readonly serviceType = 'Medicare Supplement (Medigap) Insurance';
  protected readonly schemaId = 'medigap-structured-data';
  readonly otpIds = ['what-is', 'medicare-gaps', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'turning-65', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = MEDIGAP_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  /** One list per group of `MEDIGAP_PAGE.COVERAGE.GROUPS`. */
  readonly covIcons = [
    ['i-alert', 'i-dollar', 'i-shield', 'i-dollar'],
    ['i-dollar', 'i-heart-hand', 'i-dollar', 'i-scale'],
    ['i-alert', 'i-dollar'],
  ];
  /** One list per group of `MEDIGAP_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-heart-hand', 'i-dollar', 'i-shield'],
    ['i-dollar', 'i-layers'],
    ['i-alert', 'i-dollar', 'i-globe', 'i-dollar'],
  ];
  readonly factorIcons = ['i-cal', 'i-dollar', 'i-user', 'i-flame', 'i-dollar', 'i-shield', 'i-home', 'i-cal', 'i-home'];
  readonly t65Icons = ['i-cal', 'i-shield', 'i-health', 'i-wrench'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-dollar', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly covSpans = [rep('d3 t6', 4), rep('d3 t6', 4), rep('d6 t6', 2)];
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly typeSpans = [['d4 t6', 'd4 t6', 'd4 t12'], rep('d6 t6', 2), rep('d3 t6', 4)];
  readonly factorSpans = [...rep('d4 t6', 8), 'd4 t12'];
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly t65Spans = rep('d6 t6', 4);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
