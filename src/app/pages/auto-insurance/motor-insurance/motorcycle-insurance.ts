import { Component } from '@angular/core';
import { MOTO_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-motorcycle-insurance',
  standalone: false,
  templateUrl: './motorcycle-insurance.html',
  styleUrl: './motorcycle-insurance.scss',
})
export class MotorcycleInsurance extends AutoContentPage {
  protected readonly ns = 'MOTO_PAGE';
  protected readonly pageRoute = 'motorcycleInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'motorcycleInsurance'];
  protected readonly serviceType = 'Motorcycle insurance';
  protected readonly schemaId = 'moto-structured-data';
  readonly otpIds = ['what-is', 'texas-laws', 'coverage', 'not-covered', 'cost', 'min-vs-full', 'rate-factors', 'discounts',
    'independent', 'bike-types', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = MOTO_PRODUCTS;
  readonly lawIcons = ['i-id', 'i-helmet', 'i-scale', 'i-alert'];
  readonly bikeIcons = ['i-moto', 'i-storm'];
  readonly youIcons = ['i-alert', 'i-health', 'i-heart', 'i-users'];
  readonly addonIcons = ['i-gear', 'i-helmet', 'i-wrench', 'i-route', 'i-dollar', 'i-star', 'i-trailer'];
  readonly factorIcons = ['i-user', 'i-list', 'i-gauge', 'i-dollar', 'i-pin', 'i-home', 'i-cal', 'i-id', 'i-doc', 'i-gear',
    'i-alert', 'i-layers'];
  readonly typeIcons = ['i-cruiser', 'i-gauge', 'i-route', 'i-moto', 'i-mountain', 'i-atv', 'i-scooter', 'i-trike', 'i-gear',
    'i-star', 'i-bolt', 'i-users'];
  readonly riskIcons = ['i-doc', 'i-alert', 'i-user'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star', 'i-search'];
}
