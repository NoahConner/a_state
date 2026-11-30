import { Component } from '@angular/core';
import { HOME_PRODUCTS } from '../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-insurance/auto-content-page';

@Component({
  selector: 'app-home-insurance',
  standalone: false,
  templateUrl: './home-insurance.html',
  styleUrl: './home-insurance.scss',
})
export class HomeInsurance extends AutoContentPage {
  protected readonly ns = 'HOMEOWNERS_PAGE';
  protected readonly pageRoute = 'homeInsurance';
  protected readonly crumbRoutes = ['home', 'homeInsurance'];
  protected readonly serviceType = 'Homeowners insurance';
  protected readonly schemaId = 'homeowners-structured-data';
  readonly otpIds = ['what-is', 'required', 'coverage-gap', 'coverage', 'policy-types', 'texas-programs', 'cost',
    'rate-factors', 'lower-cost', 'high-risk', 'independent', 'houston-coastal', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = HOME_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-wave', 'i-storm'];
  readonly homeIcons = ['i-home', 'i-building', 'i-key', 'i-cal'];
  readonly othersIcons = ['i-scale', 'i-heart'];
  readonly optIcons = ['i-wave', 'i-star', 'i-layers', 'i-shield'];
  readonly typeIcons = ['i-home', 'i-shield', 'i-building', 'i-key', 'i-cal', 'i-users', 'i-trailer'];
  readonly progIcons = ['i-shield', 'i-wave'];
  readonly factorIcons = ['i-pin', 'i-home', 'i-building', 'i-dollar', 'i-layers', 'i-storm', 'i-alert', 'i-doc', 'i-users'];
  readonly riskIcons = ['i-cal', 'i-wave', 'i-alert', 'i-key', 'i-flame', 'i-shield'];
  readonly coastIcons = ['i-storm', 'i-dollar', 'i-wave', 'i-home', 'i-doc', 'i-list'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-home', 'i-pin', 'i-star'];
}
