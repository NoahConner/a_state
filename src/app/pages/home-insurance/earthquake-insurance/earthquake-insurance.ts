import { Component } from '@angular/core';
import { EARTHQUAKE_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-earthquake-insurance',
  standalone: false,
  templateUrl: './earthquake-insurance.html',
  styleUrl: './earthquake-insurance.scss',
})
export class EarthquakeInsurance extends AutoContentPage {
  protected readonly ns = 'EARTHQUAKE_PAGE';
  protected readonly pageRoute = 'earthquakeInsurance';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'earthquakeInsurance'];
  protected readonly serviceType = 'Earthquake insurance';
  protected readonly schemaId = 'earthquake-structured-data';
  readonly otpIds = ['what-is', 'required', 'home-policy', 'coverage', 'not-covered', 'cost', 'how-much', 'rate-factors',
    'lower-cost', 'independent', 'oil-gas', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = EARTHQUAKE_PRODUCTS;
  readonly reqIcons = ['i-pin', 'i-home', 'i-dollar'];
  readonly homeIcons = ['i-home', 'i-flame', 'i-building'];
  readonly belongIcons = ['i-key'];
  readonly livingIcons = ['i-cal'];
  readonly addonIcons = ['i-layers', 'i-doc', 'i-wrench'];
  readonly needIcons = ['i-home', 'i-dollar', 'i-key', 'i-cal', 'i-layers'];
  readonly factorIcons = ['i-pin', 'i-oil', 'i-building', 'i-cal', 'i-layers', 'i-home', 'i-mountain', 'i-shield',
    'i-dollar', 'i-wrench'];
  readonly oilIcons = ['i-doc', 'i-oil', 'i-cal', 'i-search'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-home', 'i-pin', 'i-star'];
}
