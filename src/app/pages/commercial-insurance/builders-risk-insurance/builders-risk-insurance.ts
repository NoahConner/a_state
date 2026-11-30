import { Component } from '@angular/core';
import { BUILDERS_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-builders-risk-insurance',
  standalone: false,
  templateUrl: './builders-risk-insurance.html',
  styleUrl: './builders-risk-insurance.scss',
})
export class BuildersRiskInsurance extends AutoContentPage {
  protected readonly ns = 'BUILDERS_PAGE';
  protected readonly pageRoute = 'buildersRiskInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'buildersRiskInsurance'];
  protected readonly serviceType = "Builder's risk insurance";
  protected readonly schemaId = 'builders-risk-structured-data';
  readonly otpIds = ['what-is', 'required', 'vs-general-liability', 'who-buys', 'coverage', 'not-covered',
    'coastal-wind', 'cost', 'how-long', 'rate-factors', 'lower-cost', 'independent', 'home-builders',
    'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = BUILDERS_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-doc', 'i-building'];
  readonly whoIcons = ['i-home', 'i-wrench', 'i-building'];
  readonly causeIcons = ['i-flame', 'i-alert', 'i-storm', 'i-bolt', 'i-layers', 'i-wave'];
  readonly propIcons = ['i-building', 'i-cargo', 'i-truck', 'i-wrench'];
  readonly someIcons = ['i-clock', 'i-wave', 'i-truck'];
  readonly coastIcons = ['i-building', 'i-cal', 'i-clock', 'i-layers'];
  readonly longIcons = ['i-cal', 'i-clock', 'i-check', 'i-home'];
  readonly factorIcons = ['i-dollar', 'i-building', 'i-pin', 'i-cal', 'i-trophy', 'i-chart', 'i-shield', 'i-flame',
    'i-layers'];
  readonly homeIcons = ['i-alert', 'i-storm', 'i-home', 'i-dollar'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-building', 'i-storm', 'i-pin', 'i-star'];
}
