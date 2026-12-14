import { Component } from '@angular/core';
import { GROUP_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-group-life-insurance',
  standalone: false,
  templateUrl: './group-life-insurance.html',
  styleUrl: './group-life-insurance.scss',
})
export class GroupLifeInsurance extends AutoContentPage {
  protected readonly ns = 'GROUP_PAGE';
  protected readonly pageRoute = 'groupLifeInsurance';
  protected readonly crumbRoutes = ['home', 'lifeInsurance', 'groupLifeInsurance'];
  protected readonly serviceType = 'Group life insurance';
  protected readonly schemaId = 'group-life-structured-data';
  readonly otpIds = ['what-is', 'enough', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'small-business', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = GROUP_PRODUCTS;

  /** Id of the table section that follows "Cost" (`GROUP_PAGE.RATES`). */
  readonly rateIds = ['irs-cost-table'];
  /** The IRS table is age + cost: label left, cost right on phones. */
  readonly rateCls = ['lf-kv'];

  // Icons per card list, in the order of the translation items.
  readonly coreIcons = ['i-shield', 'i-car', 'i-shield'];
  readonly optIcons = ['i-shield', 'i-users', 'i-dollar'];
  readonly endIcons = ['i-route', 'i-briefcase'];
  readonly typeIcons = ['i-briefcase', 'i-dollar', 'i-users', 'i-briefcase', 'i-layers'];
  readonly factorIcons = ['i-briefcase', 'i-cal', 'i-alert', 'i-layers', 'i-briefcase', 'i-users', 'i-doc', 'i-dollar'];
  readonly riskIcons = ['i-briefcase', 'i-dollar', 'i-alert', 'i-chat', 'i-briefcase'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-briefcase', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly coreSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly optSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly endSpans = rep('d6 t6', 2);
  /** The two "is it enough" lists sit in half-width cards, so one item per row. */
  readonly fitSpans = rep('d12 t12', 3);
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly typeSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly factorSpans = rep('d3 t6', 8);
  readonly lowerSpans = rep('d6 t6', 6);
  readonly riskSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
