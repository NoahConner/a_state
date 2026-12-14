import { Component } from '@angular/core';
import { CONTRACT_BOND_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-contract-bonds',
  standalone: false,
  templateUrl: './contract-bonds.html',
  styleUrl: './contract-bonds.scss',
})
export class ContractBonds extends AutoContentPage {
  protected readonly ns = 'CONTRACT_BONDS_PAGE';
  protected readonly pageRoute = 'contractBonds';
  protected readonly crumbRoutes = ['home', 'suretyBondInsurance', 'contractBonds'];
  protected readonly serviceType = 'Contract Bonds';
  protected readonly schemaId = 'contract-bonds-structured-data';
  readonly otpIds = ['what-is', 'required', 'types', 'coverage', 'cost', 'rate-factors', 'lower-cost',
    'who-needs', 'independent', 'why-astate', 'steps', 'faqs'];

  readonly products = CONTRACT_BOND_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly requiredIcons = ['i-briefcase', 'i-dollar', 'i-briefcase', 'i-health'];
  /** One list per group of `CONTRACT_BONDS_PAGE.TYPES.GROUPS`. */
  readonly typeIcons = [
    ['i-briefcase'],
    ['i-shield', 'i-dollar', 'i-briefcase', 'i-wrench'],
    ['i-wrench', 'i-search', 'i-shield'],
  ];
  readonly factorIcons = ['i-briefcase', 'i-wrench', 'i-dollar', 'i-cal', 'i-star', 'i-wrench', 'i-doc'];
  readonly whoIcons = ['i-briefcase', 'i-id', 'i-briefcase', 'i-search', 'i-briefcase', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-briefcase', 'i-shield', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly partySpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly howSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly requiredSpans = rep('d6 t6', 4);
  readonly typeSpans = [['d12 t12'], rep('d3 t6', 4), ['d4 t6', 'd4 t6', 'd4 t12']];
  readonly coverSpans = rep('d6 t6', 4);
  readonly notSpans = rep('d6 t6', 6);
  readonly factorSpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly whoSpans = rep('d4 t6', 6);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
