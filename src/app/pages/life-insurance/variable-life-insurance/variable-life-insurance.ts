import { Component } from '@angular/core';
import { VARIABLE_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-variable-life-insurance',
  standalone: false,
  templateUrl: './variable-life-insurance.html',
  styleUrl: './variable-life-insurance.scss',
})
export class VariableLifeInsurance extends AutoContentPage {
  protected readonly ns = 'VARIABLE_PAGE';
  protected readonly pageRoute = 'variableLifeInsurance';
  protected readonly crumbRoutes = ['home', 'lifeInsurance', 'variableLifeInsurance'];
  protected readonly serviceType = 'Variable life insurance';
  protected readonly schemaId = 'variable-life-structured-data';
  readonly otpIds = ['what-is', 'how-it-works', 'worth-it', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'estate-business', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = VARIABLE_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly feeIcons = ['i-dollar', 'i-shield', 'i-alert', 'i-chart', 'i-dollar'];
  readonly ruleIcons = ['i-scale', 'i-cal', 'i-scale'];
  readonly causeIcons = ['i-health', 'i-car'];
  readonly riderIcons = ['i-shield', 'i-health', 'i-dollar', 'i-users'];
  readonly typeIcons = ['i-layers', 'i-chart', 'i-users', 'i-chart'];
  readonly factorIcons = ['i-cal', 'i-user', 'i-health', 'i-flame', 'i-shield', 'i-chart', 'i-dollar', 'i-alert'];
  readonly riskIcons = ['i-users', 'i-briefcase', 'i-alert', 'i-wrench'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-chat', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly feeSpans = ['d4 t6', 'd4 t6', 'd4 t12', 'd6 t6', 'd6 t6'];
  readonly ruleSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly causeSpans = rep('d6 t6', 2);
  readonly riderSpans = rep('d3 t6', 4);
  /** The two "is it worth it" lists sit in half-width cards, so one item per row. */
  readonly fitSpans = rep('d12 t12', 4);
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly typeSpans = rep('d6 t6', 4);
  readonly factorSpans = rep('d3 t6', 8);
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly riskSpans = rep('d3 t6', 4);
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
