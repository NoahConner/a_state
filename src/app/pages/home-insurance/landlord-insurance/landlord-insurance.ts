import { Component } from '@angular/core';
import { LANDLORD_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-landlord-insurance',
  standalone: false,
  templateUrl: './landlord-insurance.html',
  styleUrl: './landlord-insurance.scss',
})
export class LandlordInsurance extends AutoContentPage {
  protected readonly ns = 'LANDLORD_PAGE';
  protected readonly pageRoute = 'landlordInsurance';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'landlordInsurance'];
  protected readonly serviceType = 'Landlord insurance';
  protected readonly schemaId = 'landlord-structured-data';
  readonly otpIds = ['what-is', 'required', 'policy-forms', 'coverage', 'not-covered', 'wind-hail-flood', 'cost', 'how-much',
    'rate-factors', 'lower-cost', 'independent', 'short-term-rentals', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = LANDLORD_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-shield', 'i-building'];
  readonly propIcons = ['i-home', 'i-building', 'i-key'];
  readonly incomeIcons = ['i-dollar'];
  readonly liabIcons = ['i-scale', 'i-heart'];
  readonly eventIcons = ['i-flame', 'i-storm', 'i-alert', 'i-wave', 'i-leaf'];
  readonly addonIcons = ['i-doc', 'i-wrench', 'i-cal', 'i-users', 'i-scale'];
  readonly progIcons = ['i-storm', 'i-wave', 'i-dollar'];
  readonly needIcons = ['i-home', 'i-dollar', 'i-scale', 'i-key', 'i-building'];
  readonly factorIcons = ['i-pin', 'i-wave', 'i-cal', 'i-home', 'i-building', 'i-layers', 'i-key', 'i-alert', 'i-dollar',
    'i-doc', 'i-chart', 'i-shield'];
  readonly strIcons = ['i-chat', 'i-shield', 'i-alert', 'i-doc'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-home', 'i-pin', 'i-star'];
}
