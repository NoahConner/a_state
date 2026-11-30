import { Component } from '@angular/core';
import { EPLI_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-employment-practices-liability-insurance',
  standalone: false,
  templateUrl: './employment-practices-liability-insurance.html',
  styleUrl: './employment-practices-liability-insurance.scss',
})
export class EmploymentPracticesLiabilityInsurance extends AutoContentPage {
  protected readonly ns = 'EPLI_PAGE';
  protected readonly pageRoute = 'employmentPracticesLiabilityInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'employmentPracticesLiabilityInsurance'];
  protected readonly serviceType = 'Employment practices liability insurance';
  protected readonly schemaId = 'epli-structured-data';
  readonly otpIds = ['what-is', 'required', 'vs-general-liability', 'small-business', 'coverage', 'not-covered', 'cost',
    'how-much', 'rate-factors', 'lower-cost', 'restaurants', 'independent', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = EPLI_PRODUCTS;
  readonly smallIcons = ['i-alert', 'i-scale', 'i-users'];
  readonly claimIcons = ['i-doc', 'i-scale', 'i-alert', 'i-gavel', 'i-user', 'i-chart', 'i-chat'];
  readonly legalIcons = ['i-gavel', 'i-scale'];
  readonly someIcons = ['i-users', 'i-clock'];
  readonly needIcons = ['i-users', 'i-clock', 'i-gavel', 'i-dollar', 'i-user'];
  readonly factorIcons = ['i-users', 'i-building', 'i-route', 'i-chart', 'i-doc', 'i-trophy', 'i-shield', 'i-layers',
    'i-pin'];
  readonly restIcons = ['i-alert', 'i-cal', 'i-dollar', 'i-user'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-users', 'i-cal', 'i-pin', 'i-star'];
}
