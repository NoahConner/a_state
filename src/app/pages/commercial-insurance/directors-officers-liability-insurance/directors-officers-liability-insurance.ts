import { Component } from '@angular/core';
import { DO_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-directors-officers-liability-insurance',
  standalone: false,
  templateUrl: './directors-officers-liability-insurance.html',
  styleUrl: './directors-officers-liability-insurance.scss',
})
export class DirectorsOfficersLiabilityInsurance extends AutoContentPage {
  protected readonly ns = 'DO_PAGE';
  protected readonly pageRoute = 'directorsOfficersLiabilityInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'directorsOfficersLiabilityInsurance'];
  protected readonly serviceType = 'Directors and officers (D&O) liability insurance';
  protected readonly schemaId = 'do-structured-data';
  readonly otpIds = ['what-is', 'required', 'vs-general-liability', 'personal-lawsuits', 'coverage', 'not-covered',
    'side-a-b-c', 'cost', 'how-much', 'rate-factors', 'lower-cost', 'independent', 'nonprofits',
    'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = DO_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-users', 'i-building', 'i-heart'];
  readonly suedIcons = ['i-chart', 'i-users', 'i-dollar', 'i-search', 'i-briefcase'];
  readonly claimIcons = ['i-scale', 'i-alert', 'i-doc', 'i-users', 'i-dollar', 'i-search', 'i-merge'];
  readonly legalIcons = ['i-scale', 'i-dollar'];
  readonly someIcons = ['i-users', 'i-shield'];
  readonly needIcons = ['i-dollar', 'i-building', 'i-chart', 'i-scale', 'i-cal', 'i-clock'];
  readonly factorIcons = ['i-building', 'i-briefcase', 'i-users', 'i-chart', 'i-dollar', 'i-trophy', 'i-merge',
    'i-shield', 'i-layers'];
  readonly npIcons = ['i-shield', 'i-alert', 'i-users', 'i-heart'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-users', 'i-clock', 'i-pin', 'i-star'];
}
