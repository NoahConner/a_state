import { Directive } from '@angular/core';
import { CITY_AUTO_PRODUCTS } from '../../../components/quote-form/quote-form';
import { AutoContentPage } from '../auto-content-page';

/** Repeats `cls` `n` times (grid span classes for a card list). */
const rep = (cls: string, n: number) => Array(n).fill(cls);

/**
 * Shared behaviour of the revamped auto insurance city pages. Each city component only names its
 * translation namespace, route key and other-language URL and uses `city-page/auto-city-page.html`.
 * City text lives in `<ns>.*` (exact doc content); text shared by every city in `AUTO_CITY.*`.
 */
@Directive()
export abstract class AutoCityPage extends AutoContentPage {
  protected readonly serviceType = 'Auto insurance';
  readonly otpIds = ['overview', 'cost', 'requirements', 'coverage', 'rate-factors', 'lower-cost', 'why-astate',
    'special', 'risks', 'neighborhoods', 'faqs'];

  /** This page in the other language, for the language band button (keyed by the current language). */
  abstract readonly langHref: { en: string; es: string };

  readonly products = CITY_AUTO_PRODUCTS;

  /** Full translation key in this city's namespace. */
  k(key: string): string {
    return this.ns + '.' + key;
  }

  /** `<ns>.<key>` when this city's doc has its own wording, otherwise the shared `AUTO_CITY.<key>`. */
  shared(key: string): string {
    const own = this.k(key);
    return this.translate.instant(own) !== own ? own : 'AUTO_CITY.' + key;
  }

  // Icons per card list, in the order of the translation items (the template falls back to a shield).
  readonly reqIcons = ['i-layers', 'i-car'];
  readonly covIcons = [
    ['i-layers'],
    ['i-layers', 'i-shield', 'i-dollar', 'i-route', 'i-chart'],
    ['i-shield', 'i-health', 'i-shield', 'i-car'],
    ['i-dollar', 'i-home', 'i-layers', 'i-doc'],
  ];
  readonly factorIcons = ['i-car', 'i-cal', 'i-dollar', 'i-car', 'i-dollar', 'i-cal', 'i-briefcase', 'i-dollar', 'i-doc', 'i-layers',
    'i-car', 'i-briefcase'];
  readonly whyIcons = ['i-layers', 'i-wrench', 'i-cal', 'i-id'];
  readonly specialIcons = ['i-shield', 'i-car', 'i-users', 'i-car', 'i-dollar', 'i-briefcase'];
  readonly riskIcons = ['i-id', 'i-car', 'i-users', 'i-car'];

  // Grid spans (12 columns): dN = desktop span, tN = tablet span, so every row is full.
  readonly twoSpans = rep('d6 t6', 2);
  readonly covSpans = [['d12 t12'], [...rep('d4 t6', 3), 'd6 t6', 'd6 t12'], rep('d3 t6', 4), rep('d3 t6', 4)];
  readonly fourSpans = rep('d3 t6', 4);
  readonly factorSpans = rep('d3 t6', 12);
  readonly saveSpans = rep('d6 t6', 12);
  readonly sixSpans = rep('d4 t6', 6);
  readonly riskSpans = rep('d6 t6', 4);
}
