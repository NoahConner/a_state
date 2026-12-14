import { Component } from '@angular/core';
import { SMALLBIZ_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-small-business-health-insurance',
  standalone: false,
  templateUrl: './small-business-health-insurance.html',
  styleUrl: './small-business-health-insurance.scss',
})
export class SmallBusinessHealthInsurance extends AutoContentPage {
  protected readonly ns = 'SMALLBIZ_PAGE';
  protected readonly pageRoute = 'smallBusinessHealthInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance', 'smallBusinessHealthInsurance'];
  protected readonly serviceType = 'Small Business & Group Health Insurance';
  protected readonly schemaId = 'small-business-health-structured-data';
  readonly otpIds = ['what-is', 'required', 'who-qualifies', 'coverage', 'not-covered', 'types', 'cost', 'tax-breaks', 'compare',
    'rate-factors', 'lower-cost', 'independent', 'employer-mandate', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = SMALLBIZ_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly whoIcons = ['i-briefcase', 'i-scale', 'i-briefcase', 'i-cal'];
  /** One list per group of `SMALLBIZ_PAGE.COVERAGE.GROUPS`. */
  readonly covIcons = [
    ['i-shield', 'i-users', 'i-doc'],
    ['i-alert', 'i-health'],
    ['i-users', 'i-heart', 'i-health', 'i-wrench', 'i-health'],
  ];
  /** One list per group of `SMALLBIZ_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-briefcase', 'i-chart', 'i-dollar'],
    ['i-layers', 'i-briefcase'],
    ['i-health', 'i-briefcase'],
  ];
  readonly taxIcons = ['i-dollar', 'i-briefcase', 'i-scale', 'i-briefcase'];
  readonly factorIcons = ['i-briefcase', 'i-dollar', 'i-flame', 'i-users', 'i-cal', 'i-dollar'];
  readonly mandateIcons = ['i-cal', 'i-dollar', 'i-briefcase'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-dollar', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly whoSpans = rep('d6 t6', 4);
  readonly covSpans = [
    ['d4 t6', 'd4 t6', 'd4 t12'],
    rep('d6 t6', 2),
    [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'],
  ];
  readonly notSpans = rep('d6 t6', 6);
  readonly typeSpans = [['d4 t6', 'd4 t6', 'd4 t12'], rep('d6 t6', 2), rep('d6 t6', 2)];
  readonly taxSpans = rep('d6 t6', 4);
  readonly factorSpans = rep('d4 t6', 6);
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly mandateSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
