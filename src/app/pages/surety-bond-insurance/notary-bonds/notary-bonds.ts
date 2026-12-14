import { Component } from '@angular/core';
import { NOTARY_BOND_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-notary-bonds',
  standalone: false,
  templateUrl: './notary-bonds.html',
  styleUrl: './notary-bonds.scss',
})
export class NotaryBonds extends AutoContentPage {
  protected readonly ns = 'NOTARY_BONDS_PAGE';
  protected readonly pageRoute = 'notaryBonds';
  protected readonly crumbRoutes = ['home', 'suretyBondInsurance', 'commercialSuretyBonds', 'notaryBonds'];
  protected readonly serviceType = 'Texas Notary Bonds';
  protected readonly schemaId = 'notary-bonds-structured-data';
  readonly otpIds = ['what-is', 'required', 'coverage', 'who-needs', 'cost', 'compare', 'tips',
    'independent', 'why-astate', 'steps', 'faqs'];

  readonly products = NOTARY_BOND_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly whoIcons = ['i-scale', 'i-cal', 'i-scale', 'i-dollar', 'i-briefcase'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-shield', 'i-scale', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly partySpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly coverSpans = ['d6 t6', 'd6 t6', 'd12 t12'];
  readonly notSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly whoSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd6 t6', 'd6 t12'];
  readonly tipSpans = rep('d6 t6', 6);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
