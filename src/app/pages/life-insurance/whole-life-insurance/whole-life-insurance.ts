import { Component } from '@angular/core';
import { WHOLE_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-whole-life-insurance',
  standalone: false,
  templateUrl: './whole-life-insurance.html',
  styleUrl: './whole-life-insurance.scss',
})
export class WholeLifeInsurance extends AutoContentPage {
  protected readonly ns = 'WHOLE_PAGE';
  protected readonly pageRoute = 'wholeLifeInsurance';
  protected readonly crumbRoutes = ['home', 'lifeInsurance', 'wholeLifeInsurance'];
  protected readonly serviceType = 'Whole life insurance';
  protected readonly schemaId = 'whole-life-structured-data';
  readonly otpIds = ['what-is', 'how-it-works', 'worth-it', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = WHOLE_PRODUCTS;

  /** Ids of the three rate-table sections that follow "Cost", in the order of `WHOLE_PAGE.RATES`. */
  readonly rateIds = ['rates-nonsmokers', 'rates-smokers', 'rates-coverage-amount'];

  // Icons per card list, in the order of the translation items.
  readonly cashIcons = ['i-dollar', 'i-layers', 'i-dollar'];
  readonly ruleIcons = ['i-scale', 'i-cal', 'i-dollar', 'i-layers'];
  readonly causeIcons = ['i-health', 'i-car', 'i-health', 'i-globe'];
  readonly riderIcons = ['i-shield', 'i-chart', 'i-dollar', 'i-users', 'i-shield', 'i-car'];
  readonly typeIcons = ['i-shield', 'i-chart', 'i-dollar', 'i-clock', 'i-dollar', 'i-doc', 'i-shield', 'i-heart-hand', 'i-users'];
  readonly factorIcons = ['i-cal', 'i-user', 'i-health', 'i-layers', 'i-flame', 'i-users', 'i-wrench', 'i-alert', 'i-car', 'i-layers', 'i-dollar', 'i-layers'];
  readonly riskIcons = ['i-health', 'i-doc', 'i-health', 'i-alert', 'i-layers', 'i-id'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-id', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = rep('d4 t6', 6);
  readonly cashSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly ruleSpans = rep('d6 t6', 4);
  readonly causeSpans = rep('d3 t6', 4);
  readonly riderSpans = rep('d4 t6', 6);
  /** The two "is it a good fit" lists sit in half-width cards, so one item per row. */
  readonly fitSpans = rep('d12 t12', 5);
  readonly notSpans = rep('d6 t6', 8);
  readonly typeSpans = [...rep('d4 t6', 8), 'd4 t12'];
  readonly factorSpans = rep('d3 t6', 12);
  readonly lowerSpans = [...rep('d6 t6', 8), 'd12 t12'];
  readonly riskSpans = rep('d4 t6', 6);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
