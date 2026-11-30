import { Component } from '@angular/core';
import { IM_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-inland-marine-insurance',
  standalone: false,
  templateUrl: './inland-marine-insurance.html',
  styleUrl: './inland-marine-insurance.scss',
})
export class InlandMarineInsurance extends AutoContentPage {
  protected readonly ns = 'IM_PAGE';
  protected readonly pageRoute = 'inlandMarineInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'inlandMarineInsurance'];
  protected readonly serviceType = 'Inland marine insurance';
  protected readonly schemaId = 'inland-marine-structured-data';
  readonly otpIds = ['what-is', 'required', 'vs-commercial-property', 'who-needs-it', 'coverage', 'not-covered',
    'policy-types', 'vs-other-policies', 'cost', 'how-much', 'rate-factors', 'lower-cost', 'independent',
    'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = IM_PRODUCTS;
  readonly reqIcons = ['i-wrench', 'i-dollar', 'i-oil', 'i-truck'];
  readonly toolIcons = ['i-wrench', 'i-gear', 'i-bolt', 'i-health', 'i-camera'];
  readonly transitIcons = ['i-building', 'i-home', 'i-truck', 'i-pin'];
  readonly otherIcons = ['i-trophy', 'i-doc'];
  readonly equipIcons = ['i-wrench', 'i-list', 'i-layers', 'i-gear'];
  readonly typeTransitIcons = ['i-building', 'i-truck', 'i-route'];
  readonly othersIcons = ['i-users', 'i-cargo', 'i-trophy'];
  readonly needIcons = ['i-list', 'i-dollar', 'i-key', 'i-route', 'i-layers', 'i-doc'];
  readonly factorIcons = ['i-dollar', 'i-wrench', 'i-oil', 'i-pin', 'i-layers', 'i-chart', 'i-shield', 'i-key', 'i-doc'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-wrench', 'i-cal', 'i-pin', 'i-star'];
}
