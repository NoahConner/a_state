import { Component } from '@angular/core';
import { WIND_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-windstorm-hail-insurance',
  standalone: false,
  templateUrl: './windstorm-hail-insurance.html',
  styleUrl: './windstorm-hail-insurance.scss',
})
export class WindstormHailInsurance extends AutoContentPage {
  protected readonly ns = 'WINDSTORM_PAGE';
  protected readonly pageRoute = 'windstormHailInsurance';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'windstormHailInsurance'];
  protected readonly serviceType = 'Windstorm and hail insurance';
  protected readonly schemaId = 'windstorm-structured-data';
  readonly otpIds = ['what-is', 'required', 'home-policy', 'who-needs', 'coverage', 'not-covered', 'twia', 'twia-vs-private',
    'deductibles', 'cost', 'rate-factors', 'lower-cost', 'independent', 'checklist', 'claims', 'faqs'];

  readonly products = WIND_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-wave', 'i-home'];
  readonly whoIcons = ['i-wave', 'i-pin', 'i-briefcase'];
  readonly propIcons = ['i-home', 'i-building', 'i-key'];
  readonly extraIcons = ['i-cal', 'i-wrench', 'i-leaf'];
  readonly twiaIcons = ['i-chart', 'i-storm'];
  readonly factorIcons = ['i-pin', 'i-building', 'i-home', 'i-dollar', 'i-layers', 'i-shield', 'i-alert'];
  readonly checkIcons = ['i-cal', 'i-dollar', 'i-layers', 'i-doc', 'i-list', 'i-phone'];
}
