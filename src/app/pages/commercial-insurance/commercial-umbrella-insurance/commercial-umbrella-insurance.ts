import { Component } from '@angular/core';
import { CU_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-commercial-umbrella-insurance',
  standalone: false,
  templateUrl: './commercial-umbrella-insurance.html',
  styleUrl: './commercial-umbrella-insurance.scss',
})
export class CommercialUmbrellaInsurance extends AutoContentPage {
  protected readonly ns = 'CU_PAGE';
  protected readonly pageRoute = 'commercialUmbrellaInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'commercialUmbrellaInsurance'];
  protected readonly serviceType = 'Commercial umbrella insurance';
  protected readonly schemaId = 'commercial-umbrella-structured-data';
  readonly otpIds = ['what-is', 'how-it-works', 'required', 'vs-excess-liability', 'who-needs-it', 'coverage',
    'not-covered', 'policy-types', 'vs-other-policies', 'cost', 'how-much', 'rate-factors', 'lower-cost',
    'independent', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = CU_PRODUCTS;
  readonly howIcons = ['i-dollar', 'i-alert', 'i-umbrella', 'i-layers', 'i-shield'];
  readonly reqIcons = ['i-wrench', 'i-building', 'i-key', 'i-oil'];
  readonly liabIcons = ['i-health', 'i-home', 'i-truck', 'i-users', 'i-cargo', 'i-chat'];
  readonly legalIcons = ['i-gavel', 'i-scale'];
  readonly someIcons = ['i-food', 'i-globe'];
  readonly formIcons = ['i-umbrella', 'i-layers', 'i-chart'];
  readonly triggerIcons = ['i-cal', 'i-clock'];
  readonly programIcons = ['i-oil', 'i-users'];
  readonly needIcons = ['i-doc', 'i-building', 'i-truck', 'i-oil', 'i-layers', 'i-gavel'];
  readonly factorIcons = ['i-briefcase', 'i-umbrella', 'i-layers', 'i-truck', 'i-dollar', 'i-chart', 'i-wrench',
    'i-cargo', 'i-pin'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-cal', 'i-pin', 'i-star'];
}
