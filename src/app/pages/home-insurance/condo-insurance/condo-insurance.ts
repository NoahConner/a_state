import { Component } from '@angular/core';
import { CONDO_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-condo-insurance',
  standalone: false,
  templateUrl: './condo-insurance.html',
  styleUrl: './condo-insurance.scss',
})
export class CondoInsurance extends AutoContentPage {
  protected readonly ns = 'CONDO_PAGE';
  protected readonly pageRoute = 'condoInsurance';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'condoInsurance'];
  protected readonly serviceType = 'Condo insurance';
  protected readonly schemaId = 'condo-structured-data';
  readonly otpIds = ['what-is', 'required', 'master-policy', 'coverage', 'not-covered', 'condo-vs-renters-homeowners', 'cost',
    'city-rates', 'how-much', 'rate-factors', 'lower-cost', 'independent', 'valuables', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = CONDO_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-doc', 'i-shield'];
  readonly unitIcons = ['i-home', 'i-wrench', 'i-users'];
  readonly belongIcons = ['i-key', 'i-bolt', 'i-layers', 'i-star'];
  readonly liabIcons = ['i-scale', 'i-heart', 'i-cal'];
  readonly eventIcons = ['i-flame', 'i-alert', 'i-wave', 'i-storm'];
  readonly addonIcons = ['i-dollar', 'i-star', 'i-wrench', 'i-id'];
  readonly needIcons = ['i-home', 'i-key', 'i-scale', 'i-users', 'i-cal'];
  readonly factorIcons = ['i-pin', 'i-wave', 'i-building', 'i-layers', 'i-doc', 'i-home', 'i-scale', 'i-dollar',
    'i-chart', 'i-alert', 'i-shield', 'i-key'];
  readonly valuableIcons = ['i-star', 'i-wrench', 'i-doc'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-search', 'i-pin', 'i-star'];
}
