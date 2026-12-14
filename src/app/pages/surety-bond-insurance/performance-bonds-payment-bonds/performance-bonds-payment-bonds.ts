import { Component } from '@angular/core';
import { PERF_PAY_BOND_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-performance-bonds-payment-bonds',
  standalone: false,
  templateUrl: './performance-bonds-payment-bonds.html',
  styleUrl: './performance-bonds-payment-bonds.scss',
})
export class PerformanceBondsPaymentBonds extends AutoContentPage {
  protected readonly ns = 'PERF_PAY_BONDS_PAGE';
  protected readonly pageRoute = 'performanceBondsPaymentBonds';
  protected readonly crumbRoutes = ['home', 'suretyBondInsurance', 'contractBonds', 'performanceBondsPaymentBonds'];
  protected readonly serviceType = 'Performance and Payment Bonds';
  protected readonly schemaId = 'performance-payment-bonds-structured-data';
  readonly otpIds = ['what-is', 'required', 'coverage', 'not-covered', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'why-astate', 'steps', 'faqs'];

  readonly products = PERF_PAY_BOND_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly requiredIcons = ['i-scale', 'i-shield', 'i-briefcase'];
  readonly factorIcons = ['i-chart', 'i-wrench', 'i-dollar', 'i-doc', 'i-star', 'i-clock', 'i-alert', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-users', 'i-shield', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly partySpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly threeSpans = ['d6 t6', 'd6 t6', 'd12 t12'];
  readonly requiredSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly paySpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly notSpans = [...rep('d6 t6', 8), 'd12 t12'];
  readonly factorSpans = rep('d3 t6', 8);
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
