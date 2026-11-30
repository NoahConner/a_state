import { Component } from '@angular/core';
import { PL_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-professional-liability-insurance',
  standalone: false,
  templateUrl: './professional-liability-insurance.html',
  styleUrl: './professional-liability-insurance.scss',
})
export class ProfessionalLiabilityInsurance extends AutoContentPage {
  protected readonly ns = 'PL_PAGE';
  protected readonly pageRoute = 'professionalLiabilityInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'professionalLiabilityInsurance'];
  protected readonly serviceType = 'Professional liability insurance';
  protected readonly schemaId = 'pl-structured-data';
  readonly otpIds = ['what-is', 'required', 'vs-general-liability', 'coverage', 'not-covered', 'cost',
    'cost-by-size-industry', 'how-much', 'rate-factors', 'lower-cost', 'tech-it', 'independent', 'why-astate',
    'steps', 'switch', 'faqs'];

  readonly products = PL_PRODUCTS;
  readonly reqIcons = ['i-doc', 'i-building', 'i-id'];
  readonly mistIcons = ['i-alert', 'i-search', 'i-chat', 'i-clock', 'i-doc'];
  readonly legalIcons = ['i-gavel', 'i-scale'];
  readonly whoIcons = ['i-users', 'i-cal'];
  readonly someIcons = ['i-star', 'i-layers', 'i-globe'];
  readonly needIcons = ['i-doc', 'i-clock', 'i-cal', 'i-shield', 'i-gavel', 'i-dollar'];
  readonly factorIcons = ['i-briefcase', 'i-dollar', 'i-users', 'i-trophy', 'i-doc', 'i-shield', 'i-layers', 'i-cal',
    'i-chart', 'i-check'];
  readonly techIcons = ['i-gear', 'i-clock', 'i-alert', 'i-doc'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-id', 'i-pin', 'i-star'];
}
