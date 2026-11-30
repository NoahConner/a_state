import { Component } from '@angular/core';
import { GL_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-general-liability-insurance',
  standalone: false,
  templateUrl: './general-liability-insurance.html',
  styleUrl: './general-liability-insurance.scss',
})
export class GeneralLiabilityInsurance extends AutoContentPage {
  protected readonly ns = 'GL_PAGE';
  protected readonly pageRoute = 'generalLiabilityInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'generalLiabilityInsurance'];
  protected readonly serviceType = 'General liability insurance';
  protected readonly schemaId = 'general-liability-structured-data';
  readonly otpIds = ['what-is', 'required', 'bop', 'coverage', 'not-covered', 'cost', 'cost-by-industry', 'how-much',
    'rate-factors', 'lower-cost', 'contractors', 'independent', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = GL_PRODUCTS;
  readonly reqIcons = ['i-id', 'i-building', 'i-doc', 'i-cal'];
  readonly injIcons = ['i-users', 'i-home', 'i-wrench', 'i-heart'];
  readonly repIcons = ['i-chat', 'i-star'];
  readonly legalIcons = ['i-scale', 'i-gavel'];
  readonly extraIcons = ['i-building', 'i-food', 'i-doc'];
  readonly needIcons = ['i-shield', 'i-layers', 'i-umbrella'];
  readonly factorIcons = ['i-briefcase', 'i-chart', 'i-pin', 'i-users', 'i-home', 'i-cargo', 'i-wrench', 'i-cal', 'i-doc',
    'i-shield'];
  readonly contrIcons = ['i-users', 'i-shield', 'i-layers', 'i-wrench', 'i-gavel', 'i-search', 'i-id'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-clock', 'i-pin', 'i-star'];
}
