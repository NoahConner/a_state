import { Component } from '@angular/core';
import { COMMERCIAL_BOND_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-commercial-surety-bonds',
  standalone: false,
  templateUrl: './commercial-surety-bonds.html',
  styleUrl: './commercial-surety-bonds.scss',
})
export class CommercialSuretyBonds extends AutoContentPage {
  protected readonly ns = 'COMMERCIAL_BONDS_PAGE';
  protected readonly pageRoute = 'commercialSuretyBonds';
  protected readonly crumbRoutes = ['home', 'suretyBondInsurance', 'commercialSuretyBonds'];
  protected readonly serviceType = 'Commercial Surety Bonds';
  protected readonly schemaId = 'commercial-bonds-structured-data';
  readonly otpIds = ['what-is', 'who-needs', 'types', 'coverage', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'why-astate', 'steps', 'faqs'];

  readonly products = COMMERCIAL_BOND_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly licenseIcons = ['i-id', 'i-scale', 'i-car', 'i-globe'];
  readonly courtIcons = ['i-scale', 'i-shield'];
  readonly otherIcons = ['i-shield', 'i-car', 'i-users'];
  readonly factorIcons = ['i-dollar', 'i-layers', 'i-shield', 'i-briefcase', 'i-star', 'i-doc', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-briefcase', 'i-shield', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly partySpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly needSpans = rep('d6 t6', 4);
  readonly licenseSpans = rep('d3 t6', 4);
  readonly courtSpans = rep('d6 t6', 2);
  readonly threeSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly coverSpans = [...rep('d12 t6', 4), 'd12 t12'];
  readonly notSpans = [...rep('d12 t6', 6), 'd12 t12'];
  readonly factorSpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
  readonly lowerSpans = rep('d6 t6', 6);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
