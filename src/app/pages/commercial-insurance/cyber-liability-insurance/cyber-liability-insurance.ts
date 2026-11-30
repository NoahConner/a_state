import { Component } from '@angular/core';
import { CYBER_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-cyber-liability-insurance',
  standalone: false,
  templateUrl: './cyber-liability-insurance.html',
  styleUrl: './cyber-liability-insurance.scss',
})
export class CyberLiabilityInsurance extends AutoContentPage {
  protected readonly ns = 'CYBER_PAGE';
  protected readonly pageRoute = 'cyberLiabilityInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'cyberLiabilityInsurance'];
  protected readonly serviceType = 'Cyber liability insurance';
  protected readonly schemaId = 'cyber-structured-data';
  readonly otpIds = ['what-is', 'required', 'vs-general-liability', 'small-business', 'coverage', 'not-covered',
    'first-vs-third-party', 'cost', 'how-much', 'rate-factors', 'lower-cost', 'independent', 'medical-dental',
    'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = CYBER_PRODUCTS;
  readonly reqIcons = ['i-users', 'i-building', 'i-gavel'];
  readonly smallIcons = ['i-mail', 'i-key', 'i-dollar', 'i-alert'];
  readonly firstIcons = ['i-search', 'i-key', 'i-layers', 'i-clock', 'i-chat'];
  readonly thirdIcons = ['i-users', 'i-shield', 'i-gavel', 'i-globe'];
  readonly someIcons = ['i-dollar', 'i-route'];
  readonly needIcons = ['i-id', 'i-list', 'i-clock', 'i-doc', 'i-layers', 'i-cal'];
  readonly factorIcons = ['i-id', 'i-building', 'i-dollar', 'i-chart', 'i-shield', 'i-trophy', 'i-key', 'i-layers'];
  readonly medIcons = ['i-key', 'i-mail', 'i-gavel', 'i-health'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-cal', 'i-pin', 'i-star'];
}
