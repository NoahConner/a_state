import { Component } from '@angular/core';
import { WC_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-workers-compensation-insurance',
  standalone: false,
  templateUrl: './workers-compensation-insurance.html',
  styleUrl: './workers-compensation-insurance.scss',
})
export class WorkersCompensationInsurance extends AutoContentPage {
  protected readonly ns = 'WC_PAGE';
  protected readonly pageRoute = 'workersCompensationInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'workersCompensationInsurance'];
  protected readonly serviceType = "Workers' compensation insurance";
  protected readonly schemaId = 'wc-structured-data';
  readonly otpIds = ['what-is', 'required', 'non-subscribers', 'coverage', 'not-covered', 'cost', 'cost-by-industry',
    'rate-factors', 'lower-cost', 'contractors', 'independent', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = WC_PRODUCTS;
  readonly reqIcons = ['i-building', 'i-doc', 'i-id'];
  readonly nsIcons = ['i-scale', 'i-dollar', 'i-cal', 'i-users', 'i-briefcase'];
  readonly medIcons = ['i-heart', 'i-alert'];
  readonly incomeIcons = ['i-cal', 'i-doc', 'i-dollar', 'i-shield'];
  readonly deathIcons = ['i-users', 'i-heart-hand'];
  readonly bizIcons = ['i-scale'];
  readonly factorIcons = ['i-id', 'i-dollar', 'i-chart', 'i-doc', 'i-shield', 'i-wrench', 'i-users', 'i-cal'];
  readonly contrIcons = ['i-doc', 'i-users', 'i-building', 'i-chart'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-doc', 'i-clock', 'i-pin', 'i-star'];
}
