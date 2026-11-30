import { Component } from '@angular/core';
import { AUTO_PRODUCTS } from '../../components/quote-form/quote-form';
import { AutoContentPage } from './auto-content-page';

/** Page for each vehicle in AUTO_PAGE.VEHICLES.ITEMS; `null` has no page yet. */
const VEHICLE_ROUTES: Array<string | null> = ['carInsurance', 'commercialAutoInsurance', 'sr22Insurance', 'rideshareInsurance',
  'rvInsurance', 'motorcycleInsurance', 'classicCarInsurance', 'mexicanCarInsurance', 'atvAndUtvInsurance', 'boatInsurance',
  'trailerInsurance', null];

@Component({
  selector: 'app-auto-insurance',
  standalone: false,
  templateUrl: './auto-insurance.html',
  styleUrl: './auto-insurance.scss',
})
export class AutoInsurance extends AutoContentPage {
  protected readonly ns = 'AUTO_PAGE';
  protected readonly pageRoute = 'autoInsurance';
  protected readonly crumbRoutes = ['home', 'autoInsurance'];
  protected readonly serviceType = 'Auto insurance';
  protected readonly schemaId = 'auto-structured-data';
  readonly otpIds = ['what-is', 'texas-laws', 'coverage', 'cost', 'rate-factors', 'save', 'independent', 'vehicles', 'high-risk',
    'switch', 'why-astate', 'steps', 'faqs'];

  readonly products = AUTO_PRODUCTS;
  readonly vehicleRoutes = VEHICLE_ROUTES;
  readonly coverageIcons = ['i-scale', 'i-car', 'i-storm', 'i-alert', 'i-health', 'i-heart', 'i-doc', 'i-ride'];
  readonly factorIcons = ['i-list', 'i-user', 'i-car', 'i-pin', 'i-doc', 'i-route', 'i-layers', 'i-user', 'i-storm', 'i-ride'];
  readonly vehicleIcons = ['i-car', 'i-truck', 'i-doc', 'i-ride', 'i-rv', 'i-moto', 'i-star', 'i-globe', 'i-atv', 'i-boat',
    'i-trailer', 'i-oil'];
  readonly riskIcons = ['i-doc', 'i-alert', 'i-list', 'i-user', 'i-scale', 'i-shield'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-pin', 'i-star', 'i-search'];
}
