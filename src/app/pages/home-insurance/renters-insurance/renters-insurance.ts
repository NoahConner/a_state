import { Component } from '@angular/core';
import { RENTERS_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-renters-insurance',
  standalone: false,
  templateUrl: './renters-insurance.html',
  styleUrl: './renters-insurance.scss',
})
export class RentersInsurance extends AutoContentPage {
  protected readonly ns = 'RENTERS_PAGE';
  protected readonly pageRoute = 'rentersInsurance';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'rentersInsurance'];
  protected readonly serviceType = 'Renters insurance';
  protected readonly schemaId = 'renters-structured-data';
  readonly otpIds = ['what-is', 'required', 'landlord-policy', 'coverage', 'not-covered', 'acv-vs-replacement', 'cost',
    'city-rates', 'how-much', 'rate-factors', 'lower-cost', 'independent', 'valuables', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = RENTERS_PRODUCTS;
  readonly reqIcons = ['i-doc', 'i-users', 'i-shield'];
  readonly belongIcons = ['i-home', 'i-bolt', 'i-key', 'i-route', 'i-star'];
  readonly liabIcons = ['i-scale', 'i-heart', 'i-cal'];
  readonly eventIcons = ['i-flame', 'i-alert', 'i-wave', 'i-storm'];
  readonly addonIcons = ['i-dollar', 'i-layers', 'i-id', 'i-wrench'];
  readonly needIcons = ['i-key', 'i-scale', 'i-star', 'i-user'];
  readonly factorIcons = ['i-pin', 'i-building', 'i-key', 'i-scale', 'i-layers', 'i-doc', 'i-alert', 'i-cal',
    'i-flame', 'i-shield', 'i-heart', 'i-star'];
  readonly valuableIcons = ['i-layers', 'i-doc', 'i-cal'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-pin', 'i-star'];
}
