import { Component } from '@angular/core';
import { BID_BOND_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-bid-bonds',
  standalone: false,
  templateUrl: './bid-bonds.html',
  styleUrl: './bid-bonds.scss',
})
export class BidBonds extends AutoContentPage {
  protected readonly ns = 'BID_BONDS_PAGE';
  protected readonly pageRoute = 'bidBonds';
  protected readonly crumbRoutes = ['home', 'suretyBondInsurance', 'contractBonds', 'bidBonds'];
  protected readonly serviceType = 'Bid Bonds';
  protected readonly schemaId = 'bid-bonds-structured-data';
  readonly otpIds = ['what-is', 'required', 'coverage', 'where-used', 'cost', 'compare', 'rate-factors',
    'faster', 'independent', 'why-astate', 'steps', 'faqs'];

  readonly products = BID_BOND_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly requiredIcons = ['i-scale', 'i-pin', 'i-shield', 'i-briefcase'];
  readonly whereIcons = ['i-scale', 'i-shield', 'i-briefcase', 'i-users', 'i-wrench'];
  readonly factorIcons = ['i-chart', 'i-id', 'i-dollar', 'i-star', 'i-clock', 'i-alert'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-users', 'i-shield', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly partySpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly whySpans3 = ['d6 t6', 'd6 t6', 'd12 t12'];
  readonly requiredSpans = rep('d6 t6', 4);
  readonly coverSpans = ['d6 t6', 'd6 t6', 'd12 t12'];
  readonly notSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly whereSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly factorSpans = rep('d4 t6', 6);
  readonly fasterSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
