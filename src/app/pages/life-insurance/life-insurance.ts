import { Component } from '@angular/core';
import { LIFE_PRODUCTS } from '../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

@Component({
  selector: 'app-life-insurance',
  standalone: false,
  templateUrl: './life-insurance.html',
  styleUrl: './life-insurance.scss',
})
export class LifeInsurance extends AutoContentPage {
  protected readonly ns = 'LIFE_PAGE';
  protected readonly pageRoute = 'lifeInsurance';
  protected readonly crumbRoutes = ['home', 'lifeInsurance'];
  protected readonly serviceType = 'Life insurance';
  protected readonly schemaId = 'life-structured-data';
  readonly otpIds = ['what-is', 'required', 'how-it-works', 'how-much', 'types', 'coverage', 'not-covered', 'cost',
    'final-expense-cost', 'cost-of-waiting', 'rate-factors', 'high-risk', 'wealth-business', 'independent', 'why-astate',
    'steps', 'switch', 'faqs'];

  readonly products = LIFE_PRODUCTS;

  // Icons per card list, in the order of the translation items.
  readonly reqIcons = ['i-users', 'i-home', 'i-scale', 'i-briefcase'];
  readonly ruleIcons = ['i-scale', 'i-cal', 'i-dollar', 'i-alert'];
  readonly needIcons = ['i-dollar', 'i-users', 'i-home', 'i-users'];
  readonly typeIcons = ['i-cal', 'i-shield', 'i-layers', 'i-heart-hand', 'i-chart', 'i-briefcase', 'i-doc', 'i-shield'];
  readonly covIcons = ['i-home', 'i-dollar', 'i-health', 'i-users', 'i-heart-hand', 'i-briefcase'];
  readonly factorIcons = ['i-cal', 'i-user', 'i-health', 'i-flame', 'i-users', 'i-wrench', 'i-alert', 'i-car', 'i-layers', 'i-dollar'];
  readonly riskIcons = ['i-health', 'i-layers', 'i-flame', 'i-alert', 'i-layers', 'i-id', 'i-shield'];
  readonly wealthIcons = ['i-scale', 'i-dollar', 'i-scale', 'i-briefcase', 'i-chart'];
  readonly whyIcons = ['i-layers', 'i-scale', 'i-chat', 'i-shield', 'i-id', 'i-pin', 'i-star'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly checkSpans = rep('d6 t6', 4);
  readonly reqSpans = rep('d3 t6', 4);
  readonly ruleSpans = rep('d6 t6', 4);
  readonly needSpans = rep('d3 t6', 4);
  readonly typeSpans = [...rep('d4 t6', 6), ...rep('d6 t6', 2)];
  readonly covSpans = rep('d4 t6', 6);
  readonly notSpans = [...rep('d6 t6', 6), 'd12 t12'];
  readonly factorSpans = [...rep('d3 t6', 4), ...rep('d4 t6', 6)];
  readonly riskSpans = [...rep('d4 t6', 3), ...rep('d6 t6', 3), 'd6 t12'];
  readonly wealthSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly whySpans = [...rep('d3 t6', 4), 'd4 t6', 'd4 t6', 'd4 t12'];
}
