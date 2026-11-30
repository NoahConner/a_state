import { Component } from '@angular/core';
import { CA_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-commercial-auto-insurance',
  standalone: false,
  templateUrl: './commercial-auto-insurance.html',
  styleUrl: './commercial-auto-insurance.scss',
})
export class CommercialAutoInsurance extends AutoContentPage {
  protected readonly ns = 'CA_PAGE';
  protected readonly pageRoute = 'commercialAutoInsurance';
  protected readonly crumbRoutes = ['home', 'commercialInsurance', 'commercialAutoInsurance'];
  protected readonly serviceType = 'Commercial auto insurance';
  protected readonly schemaId = 'ca-structured-data';
  readonly otpIds = ['what-is', 'required', 'personal-policy', 'vehicles', 'coverage', 'not-covered', 'cost', 'how-much',
    'rate-factors', 'lower-cost', 'independent', 'trucking', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = CA_PRODUCTS;
  readonly persIcons = ['i-doc', 'i-route', 'i-phone'];
  readonly vehIcons = ['i-pickup', 'i-van', 'i-truck', 'i-food', 'i-bus', 'i-trailer'];
  readonly liabIcons = ['i-scale'];
  readonly vehCovIcons = ['i-car', 'i-storm', 'i-gear'];
  readonly driverIcons = ['i-health', 'i-alert'];
  readonly bizIcons = ['i-key', 'i-cargo', 'i-trailer', 'i-wrench', 'i-dollar'];
  readonly needIcons = ['i-scale', 'i-doc', 'i-cargo', 'i-car', 'i-umbrella'];
  readonly factorIcons = ['i-briefcase', 'i-truck', 'i-layers', 'i-list', 'i-user', 'i-cargo', 'i-route', 'i-pin',
    'i-alert', 'i-scale'];
  readonly truckIcons = ['i-id', 'i-doc', 'i-cargo', 'i-key'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-briefcase', 'i-pin', 'i-star'];
}
