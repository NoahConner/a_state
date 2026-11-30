import { Component } from '@angular/core';
import { UMBRELLA_PRODUCTS } from '../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-insurance/auto-content-page';

@Component({
  selector: 'app-umbrella-insurance',
  standalone: false,
  templateUrl: './umbrella-insurance.html',
  styleUrl: './umbrella-insurance.scss',
})
export class UmbrellaInsurance extends AutoContentPage {
  protected readonly ns = 'UMBRELLA_PAGE';
  protected readonly pageRoute = 'umbrellaInsurance';
  protected readonly crumbRoutes = ['home', 'umbrellaInsurance'];
  protected readonly serviceType = 'Umbrella insurance';
  protected readonly schemaId = 'umbrella-structured-data';
  readonly otpIds = ['what-is', 'required', 'coverage', 'not-covered', 'personal-vs-commercial', 'vs-other-liability',
    'who-needs', 'cost', 'how-much', 'rate-factors', 'lower-cost', 'independent', 'homestead', 'why-astate', 'steps',
    'faqs'];

  readonly products = UMBRELLA_PRODUCTS;
  readonly reqIcons = ['i-shield', 'i-building', 'i-doc', 'i-dollar'];
  readonly injIcons = ['i-heart', 'i-car'];
  readonly personalIcons = ['i-chat', 'i-shield'];
  readonly legalIcons = ['i-scale'];
  readonly otherIcons = ['i-building', 'i-alert', 'i-boat', 'i-users', 'i-globe'];
  readonly whoIcons = ['i-home', 'i-car', 'i-building', 'i-alert', 'i-sun', 'i-boat', 'i-route', 'i-users', 'i-chart'];
  readonly needIcons = ['i-dollar', 'i-chart', 'i-alert', 'i-layers', 'i-cal'];
  readonly factorIcons = ['i-shield', 'i-car', 'i-user', 'i-route', 'i-home', 'i-sun', 'i-doc', 'i-layers', 'i-pin'];
  readonly homeIcons = ['i-dollar', 'i-scale', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-umbrella', 'i-pin', 'i-star'];
}
