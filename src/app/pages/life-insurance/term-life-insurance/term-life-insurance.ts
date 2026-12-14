import { Component } from '@angular/core';
import { TERM_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-term-life-insurance',
  standalone: false,
  templateUrl: './term-life-insurance.html',
  styleUrl: './term-life-insurance.scss',
})
export class TermLifeInsurance extends AutoContentPage {
  protected readonly ns = 'TERM_PAGE';
  protected readonly pageRoute = 'termLifeInsurance';
  protected readonly crumbRoutes = ['home', 'lifeInsurance', 'termLifeInsurance'];
  protected readonly serviceType = 'Term life insurance';
  protected readonly schemaId = 'term-life-structured-data';
  readonly otpIds = ['what-is', 'required', 'how-it-works', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = TERM_PRODUCTS;

  /** Ids of the five rate-table sections that follow "Cost", in the order of `TERM_PAGE.RATES`. */
  readonly rateIds = ['rates-nonsmokers', 'rates-smokers', 'rates-health-nonsmokers', 'rates-health-smokers', 'rates-term-length'];
  /** Mobile layout of each rate table: values per row (3 side by side for the health-class table). */
  readonly rateCls = ['', '', 'lf-n3', '', ''];

  // Icons per card list, in the order of the translation items.
  readonly reqIcons = ['i-users', 'i-scale', 'i-briefcase'];
  readonly ruleIcons = ['i-scale', 'i-cal', 'i-dollar'];
  readonly endIcons = ['i-layers', 'i-cal', 'i-route', 'i-layers'];
  readonly causeIcons = ['i-health', 'i-car', 'i-health', 'i-globe'];
  readonly riderIcons = ['i-shield', 'i-users', 'i-shield', 'i-dollar', 'i-car'];
  readonly typeIcons = ['i-cal', 'i-chart', 'i-cal', 'i-health', 'i-route', 'i-dollar', 'i-doc', 'i-users', 'i-briefcase', 'i-home'];
  readonly factorIcons = ['i-cal', 'i-user', 'i-health', 'i-layers', 'i-flame', 'i-users', 'i-wrench', 'i-alert', 'i-car', 'i-layers', 'i-dollar', 'i-health'];
  readonly riskIcons = ['i-health', 'i-layers', 'i-alert', 'i-layers', 'i-id'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-id', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly threeSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly endSpans = rep('d6 t6', 4);
  readonly causeSpans = rep('d3 t6', 4);
  readonly fiveSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly typeSpans = [...rep('d4 t6', 6), ...rep('d6 t6', 4)];
  readonly factorSpans = rep('d3 t6', 12);
  readonly lowerSpans = rep('d6 t6', 8);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
