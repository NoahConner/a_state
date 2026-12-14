import { Component } from '@angular/core';
import { PET_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

@Component({
  selector: 'app-pet-insurance',
  standalone: false,
  templateUrl: './pet-insurance.html',
  styleUrl: './pet-insurance.scss',
})
export class PetInsurance extends AutoContentPage {
  protected readonly ns = 'PET_PAGE';
  protected readonly pageRoute = 'petInsurance';
  protected readonly crumbRoutes = ['home', 'petInsurance'];
  protected readonly serviceType = 'Pet Insurance';
  protected readonly schemaId = 'pet-insurance-structured-data';
  readonly otpIds = ['what-is', 'vet-costs', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors', 'lower-cost', 'independent', 'what-to-know', 'why-astate', 'steps', 'faqs'];

  readonly products = PET_PRODUCTS;

  // Card icons and 12-column grid spans (dN = desktop, tN = tablet), in the order of the translation items.
  readonly whatSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd12 t12'];
  readonly mostIcons = ['i-alert', 'i-heart', 'i-health', 'i-doc', 'i-search', 'i-shield', 'i-users'];
  readonly mostSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t12'];
  readonly someIcons = ['i-layers', 'i-health', 'i-cal'];
  readonly someSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly notSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd12 t12'];
  readonly typeIcons = ['i-alert', 'i-health', 'i-shield', 'i-users', 'i-heart'];
  readonly typeSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd6 t6', 'd6 t12'];
  readonly factorIcons = ['i-heart', 'i-layers', 'i-cal', 'i-pin', 'i-doc', 'i-dollar', 'i-chart', 'i-shield', 'i-health'];
  readonly factorSpans = ['d4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t6', 'd4 t12'];
  readonly saveSpans = ['d6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6', 'd6 t6'];
  readonly knowIcons = ['i-clock', 'i-doc', 'i-search', 'i-shield'];
  readonly knowSpans = ['d3 t6', 'd3 t6', 'd3 t6', 'd3 t6'];
  readonly whyIcons = ['i-layers', 'i-id', 'i-chat', 'i-users', 'i-shield', 'i-pin', 'i-star'];
  readonly whySpans = ['d3 t6', 'd3 t6', 'd3 t6', 'd3 t6', 'd4 t6', 'd4 t6', 'd4 t12'];
}
