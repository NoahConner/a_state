import { Component } from '@angular/core';
import { IDENTITY_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-identity-theft-protection',
  standalone: false,
  templateUrl: './identity-theft-protection.html',
  styleUrl: './identity-theft-protection.scss',
})
export class IdentityTheftProtection extends AutoContentPage {
  protected readonly ns = 'IDENTITY_THEFT_PAGE';
  protected readonly pageRoute = 'identityTheftProtection';
  protected readonly crumbRoutes = ['home', 'identityTheftProtection'];
  protected readonly serviceType = 'Identity Theft Protection';
  protected readonly schemaId = 'identity-theft-structured-data';
  readonly otpIds = ['what-is', 'how-common', 'coverage', 'not-covered', 'types', 'cost', 'rate-factors', 'lower-cost', 'who-needs', 'independent', 'if-stolen', 'why-astate', 'steps', 'faqs'];

  readonly products = IDENTITY_PRODUCTS;

  // Card icons and 12-column grid spans (dN = desktop, tN = tablet), in the order of the translation items.
  readonly howSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd12 t12'];
  readonly usualIcons = ['i-wrench', 'i-scale', 'i-dollar', 'i-id', 'i-chart'];
  readonly usualSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd6 t6', 'd6 t12'];
  readonly someIcons = ['i-dollar', 'i-users', 'i-health', 'i-search'];
  readonly someSpans = ['d3 t6', 'd3 t6', 'd3 t6', 'd3 t6'];
  readonly notSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6'];
  readonly typeIcons = ['i-home', 'i-shield', 'i-users', 'i-heart-hand', 'i-user', 'i-briefcase'];
  readonly typeSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6'];
  readonly factorIcons = ['i-layers', 'i-home', 'i-users', 'i-search', 'i-dollar', 'i-shield'];
  readonly factorSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6'];
  readonly saveSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6'];
  readonly whoIcons = ['i-home', 'i-heart-hand', 'i-users', 'i-alert', 'i-chart'];
  readonly whoSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd6 t6', 'd6 t12'];
  readonly stolenIcons = ['i-doc', 'i-dollar', 'i-shield', 'i-alert', 'i-chat', 'i-scale'];
  readonly stolenSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-users', 'i-shield', 'i-pin', 'i-star'];
  readonly whySpans = ['d3 t6', 'd3 t6', 'd3 t6', 'd3 t6', 'd4 t6', 'd4 t6', 'd4 t12'];
}
