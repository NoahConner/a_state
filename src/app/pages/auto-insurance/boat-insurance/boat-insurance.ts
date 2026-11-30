import { Component } from '@angular/core';
import { BOAT_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-boat-insurance',
  standalone: false,
  templateUrl: './boat-insurance.html',
  styleUrl: './boat-insurance.scss',
})
export class BoatInsurance extends AutoContentPage {
  protected readonly ns = 'BOAT_PAGE';
  protected readonly pageRoute = 'boatInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'boatInsurance'];
  protected readonly serviceType = 'Boat insurance';
  protected readonly schemaId = 'boat-structured-data';
  readonly otpIds = ['what-is', 'texas-laws', 'coverage', 'not-covered', 'cost', 'rate-factors', 'discounts', 'independent',
    'boat-types', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = BOAT_PRODUCTS;
  readonly lawIcons = ['i-id', 'i-user', 'i-doc', 'i-alert', 'i-globe'];
  readonly boatIcons = ['i-boat', 'i-dollar', 'i-shield', 'i-storm'];
  readonly liabIcons = ['i-scale', 'i-alert'];
  readonly youIcons = ['i-heart', 'i-users'];
  readonly addonIcons = ['i-wrench', 'i-fish', 'i-key', 'i-trailer', 'i-star', 'i-storm'];
  readonly factorIcons = ['i-boat', 'i-dollar', 'i-gauge', 'i-pin', 'i-home', 'i-user', 'i-alert', 'i-layers', 'i-cal', 'i-doc'];
  readonly typeIcons = ['i-fish', 'i-jetski', 'i-pontoon', 'i-boat', 'i-sail', 'i-globe', 'i-boat', 'i-users', 'i-wave', 'i-home',
    'i-fish', 'i-wave', 'i-bolt', 'i-gear'];
  readonly riskIcons = ['i-star', 'i-storm', 'i-user'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star', 'i-search'];
}
