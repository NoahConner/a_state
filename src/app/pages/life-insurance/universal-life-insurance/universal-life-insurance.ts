import { Component } from '@angular/core';
import { UNIVERSAL_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-universal-life-insurance',
  standalone: false,
  templateUrl: './universal-life-insurance.html',
  styleUrl: './universal-life-insurance.scss',
})
export class UniversalLifeInsurance extends AutoContentPage {
  protected readonly ns = 'UNIVERSAL_PAGE';
  protected readonly pageRoute = 'universalLifeInsurance';
  protected readonly crumbRoutes = ['home', 'lifeInsurance', 'universalLifeInsurance'];
  protected readonly serviceType = 'Universal life insurance';
  protected readonly schemaId = 'universal-life-structured-data';
  readonly otpIds = ['what-is', 'how-it-works', 'worth-it', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = UNIVERSAL_PRODUCTS;

  /** Ids of the two rate-table sections that follow "Cost", in the order of `UNIVERSAL_PAGE.RATES`. */
  readonly rateIds = ['rates-by-age', 'rates-coverage-amount'];

  // Icons per card list, in the order of the translation items.
  readonly cashIcons = ['i-dollar', 'i-chart', 'i-layers', 'i-dollar'];
  readonly ruleIcons = ['i-scale', 'i-cal', 'i-dollar', 'i-cal'];
  readonly causeIcons = ['i-health', 'i-car', 'i-health', 'i-globe'];
  readonly riderIcons = ['i-shield', 'i-cal', 'i-dollar', 'i-users', 'i-dollar', 'i-car'];
  readonly typeIcons = ['i-layers', 'i-chart', 'i-layers', 'i-chart', 'i-layers'];
  readonly factorIcons = ['i-cal', 'i-user', 'i-health', 'i-layers', 'i-flame', 'i-users', 'i-wrench', 'i-alert', 'i-car', 'i-layers', 'i-shield', 'i-chart'];
  readonly riskIcons = ['i-health', 'i-layers', 'i-alert', 'i-layers', 'i-id'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-id', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = rep('d4 t6', 6);
  readonly cashSpans = rep('d6 t6', 4);
  readonly ruleSpans = rep('d6 t6', 4);
  readonly causeSpans = rep('d3 t6', 4);
  readonly riderSpans = rep('d4 t6', 6);
  /** The two "is it a good fit" lists sit in half-width cards, so one item per row. */
  readonly fitSpans = rep('d12 t12', 5);
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly typeSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly factorSpans = rep('d3 t6', 12);
  readonly lowerSpans = [...rep('d6 t6', 8), 'd12 t12'];
  readonly riskSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
