import { Component } from '@angular/core';
import { LICENSE_PERMIT_BOND_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-license-permit-bonds',
  standalone: false,
  templateUrl: './license-permit-bonds.html',
  styleUrl: './license-permit-bonds.scss',
})
export class LicensePermitBonds extends AutoContentPage {
  protected readonly ns = 'LICENSE_PERMIT_BONDS_PAGE';
  protected readonly pageRoute = 'licensePermitBonds';
  protected readonly crumbRoutes = ['home', 'suretyBondInsurance', 'commercialSuretyBonds', 'licensePermitBonds'];
  protected readonly serviceType = 'License and Permit Bonds';
  protected readonly schemaId = 'license-permit-bonds-structured-data';
  readonly otpIds = ['what-is', 'who-needs', 'types', 'coverage', 'cost', 'rate-factors', 'lower-cost',
    'independent', 'why-astate', 'steps', 'faqs'];

  readonly products = LICENSE_PERMIT_BOND_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly stateIcons = ['i-car', 'i-shield', 'i-dollar', 'i-id'];
  readonly federalIcons = ['i-globe'];
  readonly cityIcons = ['i-briefcase', 'i-wrench'];
  readonly relatedIcons = ['i-scale'];
  readonly factorIcons = ['i-dollar', 'i-layers', 'i-shield', 'i-briefcase', 'i-star', 'i-doc', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-briefcase', 'i-shield', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly partySpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly halfSpans = rep('d6 t6', 4);
  readonly fullSpans = ['d12 t12'];
  readonly coverSpans = [...rep('d12 t6', 4), 'd12 t12'];
  readonly notSpans = rep('d12 t6', 6);
  readonly factorSpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
  readonly lowerSpans = rep('d6 t6', 6);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
