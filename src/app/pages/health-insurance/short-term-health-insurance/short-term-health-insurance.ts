import { Component } from '@angular/core';
import { SHORTTERM_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-short-term-health-insurance',
  standalone: false,
  templateUrl: './short-term-health-insurance.html',
  styleUrl: './short-term-health-insurance.scss',
})
export class ShortTermHealthInsurance extends AutoContentPage {
  protected readonly ns = 'SHORTTERM_PAGE';
  protected readonly pageRoute = 'shortTermHealthInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance', 'shortTermHealthInsurance'];
  protected readonly serviceType = 'Short-Term Health Insurance';
  protected readonly schemaId = 'short-term-health-structured-data';
  readonly otpIds = ['what-is', 'how-long', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'other-options',
    'rate-factors', 'lower-cost', 'independent', 'help', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = SHORTTERM_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  /** One list per group of `SHORTTERM_PAGE.COVERAGE.GROUPS`. */
  readonly covIcons = [
    ['i-alert', 'i-layers', 'i-health', 'i-alert'],
    ['i-users', 'i-health', 'i-users'],
    ['i-doc', 'i-heart', 'i-shield'],
  ];
  /** One list per group of `SHORTTERM_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-id', 'i-cal'],
    ['i-dollar', 'i-shield', 'i-dollar'],
    ['i-shield', 'i-users'],
    ['i-chart', 'i-globe'],
  ];
  readonly otherIcons = ['i-cal', 'i-layers', 'i-wrench', 'i-heart-hand', 'i-users', 'i-heart-hand'];
  readonly factorIcons = ['i-cal', 'i-health', 'i-flame', 'i-user', 'i-dollar', 'i-shield', 'i-dollar', 'i-cal', 'i-dollar', 'i-shield'];
  readonly helpIcons = ['i-wrench', 'i-cal', 'i-shield', 'i-health'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-dollar', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly covSpans = [rep('d3 t6', 4), ['d4 t6', 'd4 t6', 'd4 t12'], ['d4 t6', 'd4 t6', 'd4 t12']];
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly typeSpans = [rep('d6 t6', 2), ['d4 t6', 'd4 t6', 'd4 t12'], rep('d6 t6', 2), rep('d6 t6', 2)];
  readonly otherSpans = rep('d4 t6', 6);
  readonly factorSpans = [...rep('d3 t6', 4), ...rep('d4 t6', 6)];
  readonly lowerSpans = rep('d6 t6', 6);
  readonly helpSpans = rep('d3 t6', 4);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
