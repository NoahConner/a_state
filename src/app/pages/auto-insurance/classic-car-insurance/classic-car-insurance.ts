import { Component } from '@angular/core';
import { CLASSIC_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-classic-car-insurance',
  standalone: false,
  templateUrl: './classic-car-insurance.html',
  styleUrl: './classic-car-insurance.scss',
})
export class ClassicCarInsurance extends AutoContentPage {
  protected readonly ns = 'CLASSIC_PAGE';
  protected readonly pageRoute = 'classicCarInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'classicCarInsurance'];
  protected readonly serviceType = 'Classic car insurance';
  protected readonly schemaId = 'classic-structured-data';
  readonly otpIds = ['what-is', 'classic-vs-regular', 'texas-laws', 'coverage', 'not-covered', 'cost', 'rate-factors', 'discounts',
    'independent', 'car-types', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = CLASSIC_PRODUCTS;
  readonly lawIcons = ['i-scale', 'i-id', 'i-cal', 'i-search', 'i-doc'];
  readonly carIcons = ['i-dollar', 'i-car', 'i-storm', 'i-gear'];
  readonly youIcons = ['i-health', 'i-heart', 'i-alert'];
  readonly addonIcons = ['i-wrench', 'i-layers', 'i-trophy', 'i-truck', 'i-chart', 'i-trailer'];
  readonly factorIcons = ['i-dollar', 'i-star', 'i-wrench', 'i-gauge', 'i-key', 'i-car', 'i-list', 'i-alert', 'i-pin', 'i-layers'];
  readonly typeIcons = ['i-muscle', 'i-classic', 'i-pickup', 'i-sports', 'i-flame', 'i-wrench', 'i-globe', 'i-convert', 'i-bus',
    'i-barn', 'i-puzzle'];
  readonly riskIcons = ['i-star', 'i-wrench', 'i-list'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star', 'i-search'];
}
