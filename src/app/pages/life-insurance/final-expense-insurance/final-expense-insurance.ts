import { Component } from '@angular/core';
import { FINAL_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-final-expense-insurance',
  standalone: false,
  templateUrl: './final-expense-insurance.html',
  styleUrl: './final-expense-insurance.scss',
})
export class FinalExpenseInsurance extends AutoContentPage {
  protected readonly ns = 'FINAL_PAGE';
  protected readonly pageRoute = 'finalExpenseInsurance';
  protected readonly crumbRoutes = ['home', 'lifeInsurance', 'finalExpenseInsurance'];
  protected readonly serviceType = 'Final expense insurance';
  protected readonly schemaId = 'final-expense-structured-data';
  readonly otpIds = ['what-is', 'worth-it', 'coverage', 'not-covered', 'types', 'cost', 'compare', 'rate-factors',
    'lower-cost', 'independent', 'hard-to-insure', 'why-astate', 'steps', 'switch', 'faqs'];

  readonly products = FINAL_PRODUCTS;

  /** Ids of the three table sections that follow "Cost", in the order of `FINAL_PAGE.RATES`. */
  readonly rateIds = ['funeral-costs', 'rates-women', 'rates-men'];
  /** Table style per section: the funeral table is label + price; the rate tables show 3 amounts per row on phones. */
  readonly rateCls = ['lf-kv', 'lf-n3', 'lf-n3'];

  // Icons per card list, in the order of the translation items.
  readonly funeralIcons = ['i-heart-hand', 'i-shield', 'i-heart-hand', 'i-users'];
  readonly billIcons = ['i-health', 'i-dollar', 'i-scale'];
  readonly riderIcons = ['i-shield', 'i-car', 'i-users'];
  readonly typeIcons = ['i-doc', 'i-shield', 'i-id', 'i-heart-hand', 'i-shield'];
  readonly factorIcons = ['i-cal', 'i-user', 'i-health', 'i-layers', 'i-health', 'i-layers', 'i-flame', 'i-layers', 'i-shield'];
  readonly riskIcons = ['i-health', 'i-cal', 'i-alert', 'i-shield', 'i-id'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-layers', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = [...rep('d6 t6', 4), 'd12 t12'];
  readonly funeralSpans = rep('d3 t6', 4);
  readonly billSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  readonly riderSpans = ['d4 t6', 'd4 t6', 'd4 t12'];
  /** The two "is it a good fit" lists sit in half-width cards, so one item per row. */
  readonly fitSpans = rep('d12 t12', 4);
  readonly notSpans = rep('d6 t6', 8);
  readonly typeSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly factorSpans = [...rep('d4 t6', 8), 'd4 t12'];
  readonly lowerSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly riskSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
