import { Component } from '@angular/core';
import { HEALTH_PRODUCTS } from '../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-health-insurance',
  standalone: false,
  templateUrl: './health-insurance.html',
  styleUrl: './health-insurance.scss',
})
export class HealthInsurance extends AutoContentPage {
  protected readonly ns = 'HEALTH_PAGE';
  protected readonly pageRoute = 'healthInsurance';
  protected readonly crumbRoutes = ['home', 'healthInsurance'];
  protected readonly serviceType = 'Health insurance';
  protected readonly schemaId = 'health-structured-data';
  readonly otpIds = ['changes-2027', 'required', 'coverage', 'enroll', 'types', 'subsidies', 'cost', 'rate-factors',
    'lower-cost', 'ways-to-enroll', 'why-astate', 'steps', 'faqs'];

  readonly products = HEALTH_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  /** One list per group of `HEALTH_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-chart', 'i-health', 'i-users', 'i-health'],
    ['i-heart-hand', 'i-doc'],
    ['i-briefcase', 'i-wrench'],
    ['i-health', 'i-globe'],
  ];
  readonly subsidyIcons = ['i-dollar', 'i-layers', 'i-heart-hand', 'i-users'];
  readonly factorIcons = ['i-cal', 'i-dollar', 'i-flame', 'i-users', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-dollar', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly changeSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly ehbSpans = rep('d6 t6', 10);
  readonly notSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly qleSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly missedSpans = rep('d6 t6', 4);
  readonly typeSpans = [rep('d3 t6', 4), rep('d6 t6', 2), rep('d6 t6', 2), rep('d6 t6', 2)];
  readonly subsidySpans = rep('d6 t6', 4);
  readonly factorSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
