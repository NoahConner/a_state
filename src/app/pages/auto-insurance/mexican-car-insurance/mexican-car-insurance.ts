import { Component } from '@angular/core';
import { MEXICO_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

@Component({
  selector: 'app-mexican-car-insurance',
  standalone: false,
  templateUrl: './mexican-car-insurance.html',
  styleUrl: './mexican-car-insurance.scss',
})
export class MexicanCarInsurance extends AutoContentPage {
  protected readonly ns = 'MEXICO_PAGE';
  protected readonly pageRoute = 'mexicanCarInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance', 'mexicanCarInsurance'];
  protected readonly serviceType = 'Mexican car insurance';
  protected readonly schemaId = 'mexico-structured-data';
  readonly otpIds = ['what-is', 'required', 'us-policy', 'documents', 'coverage', 'not-covered', 'cost', 'rate-factors',
    'lower-cost', 'independent', 'vehicles', 'first-time', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = MEXICO_PRODUCTS;
  readonly reqIcons = ['i-x', 'i-scale', 'i-doc', 'i-pin'];
  readonly liabIcons = ['i-scale'];
  readonly youIcons = ['i-car', 'i-key', 'i-storm', 'i-heart'];
  readonly helpIcons = ['i-doc', 'i-wrench', 'i-route'];
  readonly factorIcons = ['i-cal', 'i-shield', 'i-dollar', 'i-pickup', 'i-pin', 'i-scale', 'i-layers', 'i-user', 'i-search'];
  readonly typeIcons = ['i-suv', 'i-pickup', 'i-moto', 'i-rv', 'i-trailer'];
  readonly firstIcons = ['i-cal', 'i-doc', 'i-phone', 'i-alert', 'i-route', 'i-sun', 'i-globe'];
  readonly whyIcons = ['i-shield', 'i-chat', 'i-user', 'i-globe', 'i-pin', 'i-star'];
}
