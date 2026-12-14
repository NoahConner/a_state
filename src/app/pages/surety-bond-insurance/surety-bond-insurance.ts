import { Component } from '@angular/core';
import { SURETY_PRODUCTS } from '../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-surety-bond-insurance',
  standalone: false,
  templateUrl: './surety-bond-insurance.html',
  styleUrl: './surety-bond-insurance.scss',
})
export class SuretyBondInsurance extends AutoContentPage {
  protected readonly ns = 'SURETY_PAGE';
  protected readonly pageRoute = 'suretyBondInsurance';
  protected readonly crumbRoutes = ['home', 'suretyBondInsurance'];
  protected readonly serviceType = 'Surety Bonds';
  protected readonly schemaId = 'surety-bonds-structured-data';
  readonly otpIds = ['what-is', 'who-needs', 'types', 'cost', 'rate-factors', 'lower-cost', 'bad-credit',
    'independent', 'why-astate', 'steps', 'faqs'];

  readonly products = SURETY_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly whoIcons = ['i-car', 'i-scale', 'i-briefcase', 'i-car', 'i-globe', 'i-scale'];
  /** One list per group of `SURETY_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-briefcase', 'i-dollar', 'i-wrench'],
    ['i-id', 'i-scale', 'i-globe'],
    ['i-scale', 'i-car', 'i-users'],
  ];
  readonly factorIcons = ['i-dollar', 'i-layers', 'i-shield', 'i-briefcase', 'i-star', 'i-doc'];
  readonly creditIcons = ['i-alert', 'i-dollar', 'i-star', 'i-users'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-briefcase', 'i-shield', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly partySpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly claimSpans = rep('d6 t6', 4);
  readonly whoSpans = rep('d4 t6', 6);
  readonly millerSpans = rep('d6 t6', 2);
  readonly typeSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly factorSpans = rep('d4 t6', 6);
  readonly lowerSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly creditSpans = rep('d3 t6', 4);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
