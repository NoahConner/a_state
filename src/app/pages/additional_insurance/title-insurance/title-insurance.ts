import { Component } from '@angular/core';
import { TITLE_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-title-insurance',
  standalone: false,
  templateUrl: './title-insurance.html',
  styleUrl: './title-insurance.scss',
})
export class TitleInsurance extends AutoContentPage {
  protected readonly ns = 'TITLE_PAGE';
  protected readonly pageRoute = 'titleInsurance';
  protected readonly crumbRoutes = ['home', 'titleInsurance'];
  protected readonly serviceType = 'Title Insurance';
  protected readonly schemaId = 'title-insurance-structured-data';
  readonly otpIds = ['what-is', 'title-problems', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors', 'lower-cost', 'what-to-know', 'why-astate', 'steps', 'faqs'];

  readonly products = TITLE_PRODUCTS;

  // Card icons and 12-column grid spans (dN = desktop, tN = tablet), in the order of the translation items.
  readonly whatSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd12 t12'];
  readonly problemIcons = ['i-dollar', 'i-wrench', 'i-doc', 'i-users', 'i-alert'];
  readonly problemSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd6 t6', 'd6 t12'];
  readonly mostIcons = ['i-dollar', 'i-alert', 'i-doc', 'i-users', 'i-id', 'i-scale'];
  readonly mostSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6'];
  readonly extraIcons = ['i-pin'];
  readonly extraSpans = ['d12 t12'];
  readonly notSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6'];
  readonly typeIcons = ['i-home', 'i-dollar', 'i-layers', 'i-cal', 'i-wrench', 'i-briefcase', 'i-shield'];
  readonly typeSpans = ['d3 t6', 'd3 t6', 'd3 t6', 'd3 t6', 'd4 t6', 'd4 t6', 'd4 t12'];
  readonly factorIcons = ['i-dollar', 'i-doc', 'i-layers', 'i-shield', 'i-briefcase'];
  readonly factorSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd6 t6', 'd6 t12'];
  readonly saveSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6'];
  readonly knowIcons = ['i-search', 'i-pin', 'i-shield', 'i-home', 'i-alert'];
  readonly knowSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd6 t6', 'd6 t12'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-users', 'i-home', 'i-pin', 'i-star'];
  readonly whySpans = ['d3 t6', 'd3 t6', 'd3 t6', 'd3 t6', 'd4 t6', 'd4 t6', 'd4 t12'];
}
