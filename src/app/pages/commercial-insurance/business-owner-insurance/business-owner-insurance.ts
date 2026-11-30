import { Component } from '@angular/core';
import { BOP_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-business-owner-insurance',
  standalone: false,
  templateUrl: './business-owner-insurance.html',
  styleUrl: './business-owner-insurance.scss',
})
export class BusinessOwnerInsurance extends AutoContentPage {
  protected readonly ns = 'BOP_PAGE';
  protected readonly pageRoute = 'businessOwnerInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'businessOwnerInsurance'];
  protected readonly serviceType = "Business owner's policy";
  protected readonly schemaId = 'bop-structured-data';
  readonly otpIds = ['what-is', 'required', 'bop-vs-gl', 'coverage', 'not-covered', 'who-qualifies', 'cost',
    'cost-by-industry', 'how-much', 'rate-factors', 'lower-cost', 'independent', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = BOP_PRODUCTS;
  readonly reqIcons = ['i-building', 'i-dollar', 'i-doc'];
  readonly liabIcons = ['i-users', 'i-cargo', 'i-chat', 'i-heart', 'i-flame'];
  readonly propIcons = ['i-building', 'i-briefcase', 'i-wrench', 'i-star'];
  readonly incomeIcons = ['i-dollar', 'i-key'];
  readonly addonIcons = ['i-gear', 'i-globe', 'i-alert', 'i-car'];
  readonly needIcons = ['i-shield', 'i-building', 'i-dollar', 'i-layers'];
  readonly factorIcons = ['i-briefcase', 'i-cargo', 'i-pin', 'i-building', 'i-flame', 'i-users', 'i-doc', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-pin', 'i-star'];
}
