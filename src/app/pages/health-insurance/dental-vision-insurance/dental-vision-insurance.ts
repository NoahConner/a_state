import { Component } from '@angular/core';
import { DENTAL_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-dental-vision-insurance',
  standalone: false,
  templateUrl: './dental-vision-insurance.html',
  styleUrl: './dental-vision-insurance.scss',
})
export class DentalVisionInsurance extends AutoContentPage {
  protected readonly ns = 'DENTAL_PAGE';
  protected readonly pageRoute = 'dentalVisionInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance', 'dentalVisionInsurance'];
  protected readonly serviceType = 'Dental & Vision Insurance';
  protected readonly schemaId = 'dental-vision-structured-data';
  readonly otpIds = ['what-is', 'health-plan', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'help', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = DENTAL_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly healthIcons = ['i-chart', 'i-health', 'i-heart-hand', 'i-health', 'i-search'];
  /** One list per group of `DENTAL_PAGE.COVERAGE.GROUPS`. */
  readonly covIcons = [
    ['i-shield', 'i-check', 'i-id', 'i-health', 'i-alert'],
    ['i-search', 'i-layers', 'i-search', 'i-layers', 'i-search'],
  ];
  /** One list per group of `DENTAL_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-health', 'i-users', 'i-health', 'i-id'],
    ['i-search', 'i-users', 'i-search'],
    ['i-health', 'i-users'],
  ];
  readonly factorIcons = ['i-layers', 'i-shield', 'i-cal', 'i-id', 'i-health', 'i-search', 'i-health', 'i-users', 'i-cal'];
  readonly helpIcons = ['i-wrench', 'i-layers', 'i-id', 'i-users'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-users', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly healthSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly covSpans = [[...rep('d4 t6', 3), 'd6 t6', 'd6 t12'], [...rep('d4 t6', 3), 'd6 t6', 'd6 t12']];
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly typeSpans = [rep('d3 t6', 4), ['d4 t6', 'd4 t6', 'd4 t12'], rep('d6 t6', 2)];
  readonly factorSpans = [...rep('d4 t6', 8), 'd4 t12'];
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly helpSpans = rep('d3 t6', 4);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
