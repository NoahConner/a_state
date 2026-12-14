import { Component } from '@angular/core';
import { FAMILY_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-family-health-insurance',
  standalone: false,
  templateUrl: './family-health-insurance.html',
  styleUrl: './family-health-insurance.scss',
})
export class FamilyHealthInsurance extends AutoContentPage {
  protected readonly ns = 'FAMILY_PAGE';
  protected readonly pageRoute = 'familyHealthInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance', 'familyHealthInsurance'];
  protected readonly serviceType = 'Family health insurance';
  protected readonly schemaId = 'family-health-structured-data';
  readonly otpIds = ['what-is', 'required', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'help', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = FAMILY_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  /** One list per group of `FAMILY_PAGE.COVERAGE.GROUPS`. */
  readonly covIcons = [
    ['i-shield', 'i-health', 'i-users', 'i-health'],
    ['i-alert', 'i-health'],
    ['i-doc', 'i-heart', 'i-wrench', 'i-shield'],
  ];
  /** One list per group of `FAMILY_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-users', 'i-wrench', 'i-users', 'i-wrench'],
    ['i-layers', 'i-heart-hand', 'i-users', 'i-health'],
  ];
  readonly factorIcons = ['i-shield', 'i-cal', 'i-dollar', 'i-flame', 'i-layers', 'i-users', 'i-home', 'i-wrench'];
  readonly helpIcons = ['i-users', 'i-layers', 'i-users', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-dollar', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly covSpans = [rep('d3 t6', 4), rep('d6 t6', 2), rep('d3 t6', 4)];
  readonly notSpans = rep('d6 t6', 8);
  readonly typeSpans = [rep('d3 t6', 4), rep('d3 t6', 4)];
  readonly factorSpans = rep('d3 t6', 8);
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly helpSpans = rep('d3 t6', 4);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
