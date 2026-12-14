import { Component } from '@angular/core';
import { INDIVIDUAL_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-individual-health-insurance',
  standalone: false,
  templateUrl: './individual-health-insurance.html',
  styleUrl: './individual-health-insurance.scss',
})
export class IndividualHealthInsurance extends AutoContentPage {
  protected readonly ns = 'INDIVIDUAL_PAGE';
  protected readonly pageRoute = 'individualHealthInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance', 'individualHealthInsurance'];
  protected readonly serviceType = 'Individual health insurance';
  protected readonly schemaId = 'individual-health-structured-data';
  readonly otpIds = ['what-is', 'required', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'help', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = INDIVIDUAL_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  /** One list per group of `INDIVIDUAL_PAGE.COVERAGE.GROUPS`. */
  readonly covIcons = [
    ['i-shield', 'i-users', 'i-doc', 'i-wrench'],
    ['i-alert', 'i-health'],
    ['i-heart', 'i-users', 'i-wrench', 'i-users'],
  ];
  /** One list per group of `INDIVIDUAL_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-users', 'i-wrench', 'i-users', 'i-wrench'],
    ['i-layers', 'i-dollar', 'i-health', 'i-briefcase'],
  ];
  readonly factorIcons = ['i-cal', 'i-dollar', 'i-flame', 'i-layers', 'i-users', 'i-home', 'i-wrench'];
  readonly helpIcons = ['i-wrench', 'i-dollar', 'i-users', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-dollar', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly covSpans = [rep('d3 t6', 4), rep('d6 t6', 2), rep('d3 t6', 4)];
  readonly notSpans = rep('d6 t6', 8);
  readonly typeSpans = [rep('d3 t6', 4), rep('d3 t6', 4)];
  readonly factorSpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly helpSpans = rep('d3 t6', 4);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
