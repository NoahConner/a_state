import { Component } from '@angular/core';
import { SR22_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-sr-22-insurance',
  standalone: false,
  templateUrl: './sr-22-insurance.html',
  styleUrl: './sr-22-insurance.scss',
})
export class Sr22Insurance extends AutoContentPage {
  protected readonly ns = 'SR22_PAGE';
  protected readonly pageRoute = 'sr22Insurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'sr22Insurance'];
  protected readonly serviceType = 'SR-22 insurance';
  protected readonly schemaId = 'sr22-structured-data';
  readonly otpIds = ['what-is', 'who-needs', 'how-long', 'sr22-vs-insurance', 'policy-types', 'coverage', 'cost',
    'rate-factors', 'lower-cost', 'independent', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = SR22_PRODUCTS;
  readonly whoIcons = ['i-alert', 'i-doc', 'i-id', 'i-shield', 'i-crash', 'i-gavel'];
  readonly typeIcons = ['i-key', 'i-user', 'i-car'];
  readonly reqIcons = ['i-health', 'i-scale'];
  readonly youIcons = ['i-heart', 'i-alert'];
  readonly optIcons = ['i-car', 'i-storm', 'i-wrench'];
  readonly factorIcons = ['i-alert', 'i-list', 'i-clock', 'i-user', 'i-pin', 'i-car', 'i-layers', 'i-key', 'i-doc', 'i-search'];
  readonly riskIcons = ['i-alert', 'i-id', 'i-user'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star', 'i-search'];
}
