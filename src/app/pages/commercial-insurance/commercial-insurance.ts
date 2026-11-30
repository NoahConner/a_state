import { Component } from '@angular/core';
import { COMMERCIAL_HUB_PRODUCTS } from '../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-insurance/auto-content-page';

@Component({
  selector: 'app-commercial-insurance',
  standalone: false,
  templateUrl: './commercial-insurance.html',
  styleUrl: './commercial-insurance.scss',
})
export class CommercialInsurance extends AutoContentPage {
  protected readonly ns = 'COMMERCIAL_PAGE';
  protected readonly pageRoute = 'commercialInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance'];
  protected readonly serviceType = 'Commercial insurance';
  protected readonly schemaId = 'commercial-structured-data';
  readonly otpIds = ['what-is', 'required', 'types', 'cost', 'rate-factors', 'lower-cost', 'industries', 'high-risk',
    'independent', 'why-astate', 'steps', 'faqs'];

  readonly products = COMMERCIAL_HUB_PRODUCTS;
  readonly reqIcons = ['i-truck', 'i-users', 'i-id', 'i-doc'];
  readonly liabIcons = ['i-shield', 'i-scale', 'i-users', 'i-globe', 'i-user', 'i-umbrella'];
  readonly propIcons = ['i-building', 'i-briefcase', 'i-home', 'i-wrench'];
  readonly vehIcons = ['i-truck', 'i-heart', 'i-alert'];
  readonly factorIcons = ['i-briefcase', 'i-dollar', 'i-users', 'i-truck', 'i-doc', 'i-pin', 'i-chart', 'i-shield'];
  readonly highIcons = ['i-wrench', 'i-star', 'i-search', 'i-chart', 'i-oil', 'i-layers'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-pin', 'i-star'];
}
