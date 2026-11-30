import { Component } from '@angular/core';
import { FLOOD_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-flood-insurance',
  standalone: false,
  templateUrl: './flood-insurance.html',
  styleUrl: './flood-insurance.scss',
})
export class FloodInsurance extends AutoContentPage {
  protected readonly ns = 'FLOOD_PAGE';
  protected readonly pageRoute = 'floodInsurance';
  protected readonly crumbRoutes = ['home', 'homeInsurance', 'floodInsurance'];
  protected readonly serviceType = 'Flood insurance';
  protected readonly schemaId = 'flood-structured-data';
  readonly otpIds = ['what-is', 'required', 'home-policy', 'coverage', 'not-covered', 'nfip-vs-private', 'flood-zones', 'cost',
    'rate-factors', 'lower-cost', 'waiting-period', 'independent', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = FLOOD_PRODUCTS;
  readonly reqIcons = ['i-dollar', 'i-pin', 'i-home', 'i-key'];
  readonly buildingIcons = ['i-home', 'i-bolt', 'i-gauge', 'i-gear', 'i-layers', 'i-building'];
  readonly contentsIcons = ['i-key', 'i-wrench', 'i-star'];
  readonly extraIcons = ['i-leaf', 'i-shield', 'i-dollar'];
  readonly zoneIcons = ['i-wave', 'i-pin', 'i-storm'];
  readonly factorIcons = ['i-wave', 'i-chart', 'i-storm', 'i-home', 'i-dollar', 'i-layers', 'i-alert', 'i-users'];
  readonly waitIcons = ['i-home', 'i-pin', 'i-clock', 'i-cal'];
  readonly whyIcons = ['i-layers', 'i-shield', 'i-chat', 'i-user', 'i-home', 'i-pin', 'i-star'];
}
