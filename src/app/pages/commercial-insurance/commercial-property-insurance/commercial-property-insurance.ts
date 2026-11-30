import { Component } from '@angular/core';
import { CP_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-commercial-property-insurance',
  standalone: false,
  templateUrl: './commercial-property-insurance.html',
  styleUrl: './commercial-property-insurance.scss',
})
export class CommercialPropertyInsurance extends AutoContentPage {
  protected readonly ns = 'CP_PAGE';
  protected readonly pageRoute = 'commercialPropertyInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'commercialPropertyInsurance'];
  protected readonly serviceType = 'Commercial property insurance';
  protected readonly schemaId = 'cp-structured-data';
  readonly otpIds = ['what-is', 'required', 'vs-general-liability', 'coverage', 'not-covered', 'cost',
    'cost-by-size-industry', 'how-much', 'rate-factors', 'lower-cost', 'contractors', 'independent', 'why-astate',
    'steps', 'switch', 'faqs'];

  readonly products = CP_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-key', 'i-wave'];
  readonly bldgIcons = ['i-building', 'i-cargo', 'i-wrench', 'i-star'];
  readonly perilIcons = ['i-flame', 'i-storm', 'i-alert', 'i-wave', 'i-users'];
  readonly incomeIcons = ['i-dollar', 'i-key', 'i-truck'];
  readonly addonIcons = ['i-gear', 'i-food', 'i-doc', 'i-layers', 'i-bolt'];
  readonly needIcons = ['i-home', 'i-chart', 'i-doc', 'i-dollar', 'i-storm'];
  readonly factorIcons = ['i-pin', 'i-building', 'i-cal', 'i-home', 'i-dollar', 'i-food', 'i-flame', 'i-shield',
    'i-doc', 'i-layers', 'i-chart', 'i-key'];
  readonly contrIcons = ['i-wrench', 'i-building', 'i-home', 'i-truck'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-storm', 'i-pin', 'i-star'];
}
