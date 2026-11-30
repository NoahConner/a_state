import { Component } from '@angular/core';
import { MOBILE_HOME_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-manufactured-mobile-home-insurance',
  standalone: false,
  templateUrl: './manufactured-mobile-home-insurance.html',
  styleUrl: './manufactured-mobile-home-insurance.scss',
})
export class ManufacturedMobileHomeInsurance extends AutoContentPage {
  protected readonly ns = 'MOBILE_HOME_PAGE';
  protected readonly pageRoute = 'manufacturedMobileHomeInsurance';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'manufacturedMobileHomeInsurance'];
  protected readonly serviceType = 'Manufactured home insurance';
  protected readonly schemaId = 'mobile-home-structured-data';
  readonly otpIds = ['what-is', 'required', 'home-types', 'coverage', 'not-covered', 'wind-hail-flood', 'cost', 'how-much',
    'rate-factors', 'lower-cost', 'independent', 'financing', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = MOBILE_HOME_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-pin', 'i-storm'];
  readonly homeIcons = ['i-home', 'i-layers', 'i-building'];
  readonly belongIcons = ['i-key', 'i-star'];
  readonly liabIcons = ['i-scale', 'i-heart', 'i-cal'];
  readonly eventIcons = ['i-flame', 'i-storm', 'i-alert', 'i-leaf', 'i-wave'];
  readonly addonIcons = ['i-truck', 'i-dollar', 'i-wrench', 'i-star'];
  readonly progIcons = ['i-storm', 'i-wave', 'i-shield'];
  readonly needIcons = ['i-home', 'i-key', 'i-cal', 'i-scale'];
  readonly factorIcons = ['i-pin', 'i-wave', 'i-cal', 'i-layers', 'i-building', 'i-home', 'i-trailer', 'i-dollar',
    'i-scale', 'i-chart', 'i-alert', 'i-key'];
  readonly financeIcons = ['i-doc', 'i-dollar', 'i-cal', 'i-building', 'i-wave'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-home', 'i-pin', 'i-star'];
}
