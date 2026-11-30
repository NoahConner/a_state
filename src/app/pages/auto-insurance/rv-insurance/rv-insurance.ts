import { Component } from '@angular/core';
import { RV_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-rv-insurance',
  standalone: false,
  templateUrl: './rv-insurance.html',
  styleUrl: './rv-insurance.scss',
})
export class RvInsurance extends AutoContentPage {
  protected readonly ns = 'RV_PAGE';
  protected readonly pageRoute = 'rvInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'rvInsurance'];
  protected readonly serviceType = 'RV insurance';
  protected readonly schemaId = 'rv-structured-data';
  readonly otpIds = ['what-is', 'texas-laws', 'coverage', 'not-covered', 'cost', 'rate-factors', 'discounts', 'independent',
    'rv-types', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = RV_PRODUCTS;
  readonly lawIcons = ['i-scale', 'i-health', 'i-fifth', 'i-id', 'i-globe'];
  readonly rvIcons = ['i-rv', 'i-storm', 'i-dollar', 'i-star', 'i-gear'];
  readonly liabIcons = ['i-scale', 'i-tent'];
  readonly youIcons = ['i-health', 'i-heart', 'i-alert'];
  readonly addonIcons = ['i-key', 'i-home', 'i-tent', 'i-route', 'i-wrench', 'i-trailer'];
  readonly factorIcons = ['i-rv', 'i-dollar', 'i-home', 'i-route', 'i-pin', 'i-list', 'i-alert', 'i-layers', 'i-doc'];
  readonly typeIcons = ['i-rv', 'i-bus', 'i-van', 'i-rvc', 'i-trailer', 'i-fifth', 'i-atv', 'i-tent', 'i-pickup', 'i-home', 'i-bus'];
  readonly riskIcons = ['i-home', 'i-star', 'i-list'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star', 'i-search'];
}
