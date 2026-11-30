import { Component } from '@angular/core';
import { RIDE_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-rideshare-insurance',
  standalone: false,
  templateUrl: './rideshare-insurance.html',
  styleUrl: './rideshare-insurance.scss',
})
export class RideshareInsurance extends AutoContentPage {
  protected readonly ns = 'RIDE_PAGE';
  protected readonly pageRoute = 'rideshareInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'rideshareInsurance'];
  protected readonly serviceType = 'Rideshare insurance';
  protected readonly schemaId = 'ride-structured-data';
  readonly otpIds = ['what-is', 'required', 'periods', 'personal-policy', 'coverage', 'not-covered', 'cost', 'rate-factors',
    'lower-cost', 'delivery', 'independent', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = RIDE_PRODUCTS;
  readonly reqIcons = ['i-phone', 'i-users', 'i-x', 'i-shield'];
  readonly personalIcons = ['i-chat', 'i-doc', 'i-food'];
  readonly gapIcons = ['i-scale', 'i-car'];
  readonly youIcons = ['i-health', 'i-alert'];
  readonly carIcons = ['i-car', 'i-storm', 'i-dollar'];
  readonly extraIcons = ['i-key', 'i-wrench', 'i-layers'];
  readonly factorIcons = ['i-list', 'i-car', 'i-shield', 'i-layers', 'i-pin', 'i-cal', 'i-phone', 'i-user', 'i-alert', 'i-doc'];
  readonly deliveryIcons = ['i-food', 'i-layers', 'i-briefcase'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star'];
}
