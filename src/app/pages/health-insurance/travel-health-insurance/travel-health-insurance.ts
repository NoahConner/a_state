import { Component } from '@angular/core';
import { TRAVEL_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-travel-health-insurance',
  standalone: false,
  templateUrl: './travel-health-insurance.html',
  styleUrl: './travel-health-insurance.scss',
})
export class TravelHealthInsurance extends AutoContentPage {
  protected readonly ns = 'TRAVEL_PAGE';
  protected readonly pageRoute = 'travelHealthInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance', 'travelHealthInsurance'];
  protected readonly serviceType = 'Travel Health Insurance';
  protected readonly schemaId = 'travel-health-structured-data';
  readonly otpIds = ['what-is', 'coverage-abroad', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'help', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = TRAVEL_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly abroadIcons = ['i-heart-hand', 'i-alert', 'i-heart-hand', 'i-dollar', 'i-wrench'];
  /** One list per group of `TRAVEL_PAGE.COVERAGE.GROUPS`. */
  readonly covIcons = [
    ['i-alert', 'i-doc', 'i-health'],
    ['i-alert', 'i-globe', 'i-alert'],
    ['i-layers', 'i-users', 'i-layers'],
  ];
  /** One list per group of `TRAVEL_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-globe', 'i-cal', 'i-globe'],
    ['i-globe'],
    ['i-briefcase', 'i-alert'],
  ];
  readonly factorIcons = ['i-cal', 'i-globe', 'i-dollar', 'i-health', 'i-dollar', 'i-layers', 'i-dollar', 'i-globe'];
  readonly helpIcons = ['i-globe', 'i-id', 'i-globe', 'i-scale', 'i-alert'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-globe', 'i-id', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly abroadSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly covSpans = [0, 1, 2].map(() => ['d4 t6', 'd4 t6', 'd4 t12']);
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly typeSpans = [['d4 t6', 'd4 t6', 'd4 t12'], ['d12 t12'], rep('d6 t6', 2)];
  readonly factorSpans = rep('d3 t6', 8);
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly helpSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
