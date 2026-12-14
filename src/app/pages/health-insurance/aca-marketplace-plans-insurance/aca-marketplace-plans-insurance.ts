import { Component } from '@angular/core';
import { ACA_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-aca-marketplace-plans-insurance',
  standalone: false,
  templateUrl: './aca-marketplace-plans-insurance.html',
  styleUrl: './aca-marketplace-plans-insurance.scss',
})
export class AcaMarketplacePlansInsurance extends AutoContentPage {
  protected readonly ns = 'ACA_PAGE';
  protected readonly pageRoute = 'acaMarketplacePlansInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance', 'acaMarketplacePlansInsurance'];
  protected readonly serviceType = 'ACA marketplace plans';
  protected readonly schemaId = 'aca-marketplace-structured-data';
  readonly otpIds = ['what-is', 'uninsured', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'help', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = ACA_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  /** One list per group of `ACA_PAGE.COVERAGE.GROUPS`. */
  readonly covIcons = [
    ['i-shield', 'i-users', 'i-doc'],
    ['i-alert', 'i-health'],
    ['i-users', 'i-heart', 'i-health', 'i-wrench', 'i-health'],
  ];
  /** One list per group of `ACA_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-layers', 'i-dollar', 'i-layers', 'i-dollar', 'i-scale'],
    ['i-users', 'i-wrench', 'i-users', 'i-wrench'],
  ];
  readonly factorIcons = ['i-cal', 'i-dollar', 'i-flame', 'i-layers', 'i-users', 'i-shield', 'i-home'];
  readonly helpIcons = ['i-wrench', 'i-dollar', 'i-users', 'i-cal'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-dollar', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly covSpans = [
    ['d4 t6', 'd4 t6', 'd4 t12'],
    rep('d6 t6', 2),
    [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'],
  ];
  readonly notSpans = [...rep('d6 t6', 8), 'd12 t12'];
  readonly typeSpans = [[...rep('d4 t6', 3), 'd6 t6', 'd6 t12'], rep('d3 t6', 4)];
  readonly factorSpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
  readonly lowerSpans = [...rep('d6 t6', 8), 'd12 t12'];
  readonly helpSpans = rep('d3 t6', 4);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
