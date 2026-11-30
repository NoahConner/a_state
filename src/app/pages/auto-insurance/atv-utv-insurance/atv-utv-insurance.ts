import { Component } from '@angular/core';
import { ATV_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-atv-utv-insurance',
  standalone: false,
  templateUrl: './atv-utv-insurance.html',
  styleUrl: './atv-utv-insurance.scss',
})
export class AtvAndUtvInsurance extends AutoContentPage {
  protected readonly ns = 'ATV_PAGE';
  protected readonly pageRoute = 'atvAndUtvInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'atvAndUtvInsurance'];
  protected readonly serviceType = 'ATV and UTV insurance';
  protected readonly schemaId = 'atv-structured-data';
  readonly otpIds = ['what-is', 'required', 'texas-laws', 'coverage', 'not-covered', 'cost', 'rate-factors', 'lower-cost',
    'independent', 'vehicle-types', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = ATV_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-mountain', 'i-golf', 'i-home'];
  readonly liabIcons = ['i-health', 'i-scale', 'i-users'];
  readonly youIcons = ['i-atv', 'i-storm', 'i-heart', 'i-alert'];
  readonly addonIcons = ['i-gear', 'i-helmet', 'i-route', 'i-trailer', 'i-star'];
  readonly factorIcons = ['i-atv', 'i-dollar', 'i-mountain', 'i-key', 'i-user', 'i-list', 'i-layers', 'i-gear', 'i-doc', 'i-search'];
  readonly typeIcons = ['i-atv', 'i-helmet', 'i-utv', 'i-barn', 'i-golf', 'i-wave', 'i-bolt'];
  readonly riskIcons = ['i-alert', 'i-users', 'i-cal'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star', 'i-search'];
}
