import { Component } from '@angular/core';
import { TRAILER_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-trailer-insurance',
  standalone: false,
  templateUrl: './trailer-insurance.html',
  styleUrl: './trailer-insurance.scss',
})
export class TrailerInsurance extends AutoContentPage {
  protected readonly ns = 'TRAILER_PAGE';
  protected readonly pageRoute = 'trailerInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'trailerInsurance'];
  protected readonly serviceType = 'Trailer insurance';
  protected readonly schemaId = 'trailer-structured-data';
  readonly otpIds = ['what-is', 'required', 'auto-policy', 'texas-laws', 'coverage', 'not-covered', 'cost', 'rate-factors',
    'lower-cost', 'independent', 'trailer-types', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = TRAILER_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-briefcase', 'i-rv', 'i-pin'];
  readonly trailerIcons = ['i-trailer', 'i-storm', 'i-star'];
  readonly insideIcons = ['i-key', 'i-gear', 'i-briefcase'];
  readonly extrasIcons = ['i-scale', 'i-wrench'];
  readonly factorIcons = ['i-trailer', 'i-dollar', 'i-scale', 'i-route', 'i-key', 'i-cargo', 'i-list', 'i-layers', 'i-doc', 'i-search'];
  readonly typeIcons = ['i-trailer', 'i-cargo', 'i-horse', 'i-boat', 'i-truck', 'i-mountain', 'i-food', 'i-leaf', 'i-fifth'];
  readonly riskIcons = ['i-alert', 'i-cal', 'i-users'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star', 'i-search'];
}
