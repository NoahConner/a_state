import { Directive } from '@angular/core';
import { CITY_HOME_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../../auto-insurance/auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

/**
 * Shared behaviour of the revamped homeowners insurance city pages. Each city component only names
 * its translation namespace, route key and other-language URL and uses `city-page/home-city-page.html`.
 * City text lives in `<ns>.*` (exact doc content); text shared by every city in `HOME_CITY.*`.
 */
@Directive()
export abstract class HomeCityPage extends AutoContentPage {
  protected readonly serviceType = 'Homeowners insurance';
  readonly otpIds = ['overview', 'cost', 'local', 'coverage', 'not-covered', 'risks', 'rate-factors', 'discounts',
    'why-astate', 'types', 'neighborhoods', 'faqs'];

  /** This page in the other language, for the language band button (keyed by the current language). */
  abstract readonly langHref: { en: string; es: string };

  readonly products = CITY_HOME_PRODUCTS;

  /** Full translation key in this city's namespace. */
  k(key: string): string {
    return this.ns + '.' + key;
  }

  /** `<ns>.<key>` when this city's doc has its own wording, otherwise the shared `HOME_CITY.<key>`. */
  shared(key: string): string {
    const own = this.k(key);
    return this.translate.instant(own) !== own ? own : 'HOME_CITY.' + key;
  }

  // Icons per card list, in the order of the translation items (the template falls back to a shield).
  readonly covIcons = [
    ['i-layers', 'i-shield', 'i-layers', 'i-shield', 'i-home', 'i-health'],
    ['i-layers', 'i-scale', 'i-route', 'i-alert'],
  ];
  readonly riskIcons = ['i-home', 'i-cal', 'i-dollar', 'i-cal', 'i-home'];
  readonly factorIcons = ['i-alert', 'i-cal', 'i-wrench', 'i-briefcase', 'i-dollar', 'i-doc', 'i-dollar', 'i-shield', 'i-scale',
    'i-dollar', 'i-layers', 'i-home'];
  readonly whyIcons = ['i-layers', 'i-wrench', 'i-cal', 'i-id'];
  readonly typeIcons = ['i-briefcase', 'i-shield', 'i-home', 'i-shield', 'i-briefcase', 'i-shield', 'i-home', 'i-shield'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly fourSpans = rep('d3 t6', 4);
  readonly covSpans = [rep('d4 t6', 6), this.fourSpans];
  readonly riskSpans = [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'];
  readonly factorSpans = rep('d3 t6', 12);
  readonly typeSpans = [...rep('d4 t6', 6), ...rep('d6 t6', 2)];
}
