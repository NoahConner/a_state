import { Component } from '@angular/core';
import { CAR_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-car-insurance',
  standalone: false,
  templateUrl: './car-insurance.html',
  styleUrl: './car-insurance.scss',
})
export class CarInsurance extends AutoContentPage {
  protected readonly ns = 'CAR_PAGE';
  protected readonly pageRoute = 'carInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'carInsurance'];
  protected readonly serviceType = 'Car insurance';
  protected readonly schemaId = 'car-structured-data';
  readonly otpIds = ['texas-law', 'cost', 'find-cheap', 'min-vs-full', 'coverage', 'vehicle-type', 'rate-factors', 'discounts',
    'independent', 'high-risk', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = CAR_PRODUCTS;
  readonly baseIcons = ['i-scale', 'i-health', 'i-alert'];
  readonly ownIcons = ['i-car', 'i-storm'];
  readonly addonIcons = ['i-heart', 'i-dollar', 'i-key', 'i-wrench', 'i-ride', 'i-gear', 'i-heart-hand'];
  readonly typeIcons = ['i-car', 'i-suv', 'i-pickup', 'i-gauge', 'i-bolt', 'i-leaf', 'i-van', 'i-gear'];
  readonly factorIcons = ['i-list', 'i-pin', 'i-user', 'i-doc', 'i-car', 'i-route', 'i-alert', 'i-layers', 'i-cal'];
  readonly riskIcons = ['i-doc', 'i-alert', 'i-user', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-pin', 'i-star', 'i-search'];
}
