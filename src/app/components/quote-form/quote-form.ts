import { ChangeDetectorRef, Component, ElementRef, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Language } from '../../services/language';
import { QuoteLeadCaptureService } from '../../services/quote-lead-capture.service';
import { buildRoute } from '../header/header';

export type ProductKey = string;

export interface Product {
  key: ProductKey;
  icon: string;
  /** Label key under `<ns>.PRODUCTS` for the hero form; the final form uses `finalLabel`. */
  label: string;
  finalLabel: string;
  /** Detailed quote page the visitor continues to after the short form. */
  quoteRouteKey: string;
}

export const PRODUCTS: Product[] = [
  { key: 'auto', icon: 'i-car', label: 'AUTO', finalLabel: 'AUTO', quoteRouteKey: 'getAutoQuote' },
  { key: 'home', icon: 'i-home', label: 'HOME', finalLabel: 'HOMEOWNERS', quoteRouteKey: 'getHomeQuote' },
  { key: 'business', icon: 'i-briefcase', label: 'BUSINESS', finalLabel: 'COMMERCIAL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'life', icon: 'i-heart', label: 'LIFE', finalLabel: 'LIFE', quoteRouteKey: 'getLifeQuote' },
  { key: 'health', icon: 'i-health', label: 'HEALTH', finalLabel: 'HEALTH', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAQuote' },
];

/** Auto insurance page: kinds of vehicle cover instead of lines of insurance. */
export const AUTO_PRODUCTS: Product[] = [
  { key: 'personal', icon: 'i-car', label: 'PERSONAL', finalLabel: 'PERSONAL', quoteRouteKey: 'getAutoQuote' },
  { key: 'commercial', icon: 'i-truck', label: 'COMMERCIAL', finalLabel: 'COMMERCIAL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'sr22', icon: 'i-doc', label: 'SR22', finalLabel: 'SR22', quoteRouteKey: 'getAutoQuote' },
  { key: 'rideshare', icon: 'i-ride', label: 'RIDESHARE', finalLabel: 'RIDESHARE', quoteRouteKey: 'getAutoQuote' },
  { key: 'rv', icon: 'i-rv', label: 'RV', finalLabel: 'RV', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAQuote' },
];

/** Auto insurance city pages (Houston, ...): the Auto page choices with the city-page icons. */
export const CITY_AUTO_PRODUCTS: Product[] = [
  { key: 'personal', icon: 'i-car', label: 'PERSONAL', finalLabel: 'PERSONAL', quoteRouteKey: 'getAutoQuote' },
  { key: 'commercial', icon: 'i-briefcase', label: 'COMMERCIAL', finalLabel: 'COMMERCIAL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'sr22', icon: 'i-doc', label: 'SR22', finalLabel: 'SR22', quoteRouteKey: 'getAutoQuote' },
  { key: 'rideshare', icon: 'i-users', label: 'RIDESHARE', finalLabel: 'RIDESHARE', quoteRouteKey: 'getAutoQuote' },
  { key: 'rv', icon: 'i-home', label: 'RV', finalLabel: 'RV', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** Car insurance page: vehicle types. All go to the auto quote page. */
export const CAR_PRODUCTS: Product[] = [
  { key: 'sedan', icon: 'i-car', label: 'SEDAN', finalLabel: 'SEDAN', quoteRouteKey: 'getAutoQuote' },
  { key: 'suv', icon: 'i-suv', label: 'SUV', finalLabel: 'SUV', quoteRouteKey: 'getAutoQuote' },
  { key: 'truck', icon: 'i-pickup', label: 'TRUCK', finalLabel: 'TRUCK', quoteRouteKey: 'getAutoQuote' },
  { key: 'sports', icon: 'i-gauge', label: 'SPORTS', finalLabel: 'SPORTS', quoteRouteKey: 'getAutoQuote' },
  { key: 'ev', icon: 'i-bolt', label: 'EV', finalLabel: 'EV', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** Motorcycle insurance page: bike types. All go to the auto quote page. */
export const MOTO_PRODUCTS: Product[] = [
  { key: 'standard', icon: 'i-moto', label: 'STANDARD', finalLabel: 'STANDARD', quoteRouteKey: 'getAutoQuote' },
  { key: 'cruiser', icon: 'i-cruiser', label: 'CRUISER', finalLabel: 'CRUISER', quoteRouteKey: 'getAutoQuote' },
  { key: 'sport', icon: 'i-gauge', label: 'SPORT', finalLabel: 'SPORT', quoteRouteKey: 'getAutoQuote' },
  { key: 'touring', icon: 'i-route', label: 'TOURING', finalLabel: 'TOURING', quoteRouteKey: 'getAutoQuote' },
  { key: 'adventure', icon: 'i-mountain', label: 'ADVENTURE', finalLabel: 'ADVENTURE', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** Classic Car Insurance page: type of classic car. */
export const CLASSIC_PRODUCTS: Product[] = [
  { key: 'muscle', icon: 'i-muscle', label: 'MUSCLE', finalLabel: 'MUSCLE', quoteRouteKey: 'getAutoQuote' },
  { key: 'vintage', icon: 'i-classic', label: 'VINTAGE', finalLabel: 'VINTAGE', quoteRouteKey: 'getAutoQuote' },
  { key: 'classic-truck', icon: 'i-pickup', label: 'TRUCK', finalLabel: 'TRUCK', quoteRouteKey: 'getAutoQuote' },
  { key: 'sports-exotic', icon: 'i-sports', label: 'SPORTS', finalLabel: 'SPORTS', quoteRouteKey: 'getAutoQuote' },
  { key: 'hot-rod-custom', icon: 'i-flame', label: 'HOTROD', finalLabel: 'HOTROD', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** Boat Insurance page: type of boat. */
export const BOAT_PRODUCTS: Product[] = [
  { key: 'fishing', icon: 'i-fish', label: 'FISHING', finalLabel: 'FISHING', quoteRouteKey: 'getAutoQuote' },
  { key: 'pontoon', icon: 'i-pontoon', label: 'PONTOON', finalLabel: 'PONTOON', quoteRouteKey: 'getAutoQuote' },
  { key: 'bowrider', icon: 'i-boat', label: 'BOWRIDER', finalLabel: 'BOWRIDER', quoteRouteKey: 'getAutoQuote' },
  { key: 'pwc', icon: 'i-jetski', label: 'PWC', finalLabel: 'PWC', quoteRouteKey: 'getAutoQuote' },
  { key: 'sailboat', icon: 'i-sail', label: 'SAILBOAT', finalLabel: 'SAILBOAT', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** SR-22 Insurance page: the driver's SR-22 situation. */
export const SR22_PRODUCTS: Product[] = [
  { key: 'owner', icon: 'i-key', label: 'OWNER', finalLabel: 'OWNER', quoteRouteKey: 'getAutoQuote' },
  { key: 'non-owner', icon: 'i-user', label: 'NON_OWNER', finalLabel: 'NON_OWNER', quoteRouteKey: 'getAutoQuote' },
  { key: 'dwi', icon: 'i-alert', label: 'DWI', finalLabel: 'DWI', quoteRouteKey: 'getAutoQuote' },
  { key: 'uninsured-accident', icon: 'i-crash', label: 'UNINSURED', finalLabel: 'UNINSURED', quoteRouteKey: 'getAutoQuote' },
  { key: 'license-reinstatement', icon: 'i-id', label: 'REINSTATEMENT', finalLabel: 'REINSTATEMENT', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** ATV & UTV Insurance page: type of off-road vehicle. */
export const ATV_PRODUCTS: Product[] = [
  { key: 'sport-atv', icon: 'i-atv', label: 'SPORT', finalLabel: 'SPORT', quoteRouteKey: 'getAutoQuote' },
  { key: 'utility-atv', icon: 'i-wrench', label: 'UTILITY', finalLabel: 'UTILITY', quoteRouteKey: 'getAutoQuote' },
  { key: 'side-by-side', icon: 'i-utv', label: 'SXS', finalLabel: 'SXS', quoteRouteKey: 'getAutoQuote' },
  { key: 'youth-atv', icon: 'i-helmet', label: 'YOUTH', finalLabel: 'YOUTH', quoteRouteKey: 'getAutoQuote' },
  { key: 'golf-cart-lsv', icon: 'i-golf', label: 'GOLF', finalLabel: 'GOLF', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** Trailer Insurance page: type of trailer. */
export const TRAILER_PRODUCTS: Product[] = [
  { key: 'utility', icon: 'i-trailer', label: 'UTILITY', finalLabel: 'UTILITY', quoteRouteKey: 'getAutoQuote' },
  { key: 'enclosed-cargo', icon: 'i-cargo', label: 'CARGO', finalLabel: 'CARGO', quoteRouteKey: 'getAutoQuote' },
  { key: 'horse-livestock', icon: 'i-horse', label: 'HORSE', finalLabel: 'HORSE', quoteRouteKey: 'getAutoQuote' },
  { key: 'boat', icon: 'i-boat', label: 'BOAT', finalLabel: 'BOAT', quoteRouteKey: 'getAutoQuote' },
  { key: 'concession', icon: 'i-food', label: 'CONCESSION', finalLabel: 'CONCESSION', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** Mexican Car Insurance page: coverage or trip length. */
export const MEXICO_PRODUCTS: Product[] = [
  { key: 'liability', icon: 'i-scale', label: 'LIABILITY', finalLabel: 'LIABILITY', quoteRouteKey: 'getAutoQuote' },
  { key: 'full-coverage', icon: 'i-shield', label: 'FULL', finalLabel: 'FULL', quoteRouteKey: 'getAutoQuote' },
  { key: 'single-trip', icon: 'i-route', label: 'SINGLE', finalLabel: 'SINGLE', quoteRouteKey: 'getAutoQuote' },
  { key: '6-month', icon: 'i-cal', label: 'SIX_MONTH', finalLabel: 'SIX_MONTH', quoteRouteKey: 'getAutoQuote' },
  { key: 'annual', icon: 'i-star', label: 'ANNUAL', finalLabel: 'ANNUAL', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** RV & Motorhome Insurance page: type of RV. */
export const RV_PRODUCTS: Product[] = [
  { key: 'class-a', icon: 'i-rv', label: 'CLASS_A', finalLabel: 'CLASS_A', quoteRouteKey: 'getAutoQuote' },
  { key: 'class-b', icon: 'i-van', label: 'CLASS_B', finalLabel: 'CLASS_B', quoteRouteKey: 'getAutoQuote' },
  { key: 'class-c', icon: 'i-rvc', label: 'CLASS_C', finalLabel: 'CLASS_C', quoteRouteKey: 'getAutoQuote' },
  { key: 'travel-trailer', icon: 'i-trailer', label: 'TRAVEL', finalLabel: 'TRAVEL', quoteRouteKey: 'getAutoQuote' },
  { key: 'fifth-wheel', icon: 'i-fifth', label: 'FIFTH', finalLabel: 'FIFTH', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** Rideshare Insurance page: which apps the driver works for. */
export const RIDE_PRODUCTS: Product[] = [
  { key: 'uber', icon: 'i-car', label: 'UBER', finalLabel: 'UBER', quoteRouteKey: 'getAutoQuote' },
  { key: 'lyft', icon: 'i-users', label: 'LYFT', finalLabel: 'LYFT', quoteRouteKey: 'getAutoQuote' },
  { key: 'delivery', icon: 'i-food', label: 'DELIVERY', finalLabel: 'DELIVERY', quoteRouteKey: 'getAutoQuote' },
  { key: 'multiple-apps', icon: 'i-layers', label: 'MULTIPLE', finalLabel: 'MULTIPLE', quoteRouteKey: 'getAutoQuote' },
  { key: 'sr-22', icon: 'i-doc', label: 'SR22', finalLabel: 'SR22', quoteRouteKey: 'getAutoQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAutoQuote' },
];

/** Homeowners Insurance page: kind of home. */
export const HOME_PRODUCTS: Product[] = [
  { key: 'standard-home', icon: 'i-home', label: 'STANDARD', finalLabel: 'STANDARD', quoteRouteKey: 'getHomeQuote' },
  { key: 'comprehensive', icon: 'i-shield', label: 'COMPREHENSIVE', finalLabel: 'COMPREHENSIVE', quoteRouteKey: 'getHomeQuote' },
  { key: 'condo', icon: 'i-building', label: 'CONDO', finalLabel: 'CONDO', quoteRouteKey: 'getHomeQuote' },
  { key: 'renters', icon: 'i-key', label: 'RENTERS', finalLabel: 'RENTERS', quoteRouteKey: 'getHomeQuote' },
  { key: 'older-home', icon: 'i-cal', label: 'OLDER', finalLabel: 'OLDER', quoteRouteKey: 'getHomeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

/** Homeowners insurance city pages (Houston, ...): kind of home, with the city-page icons. */
export const CITY_HOME_PRODUCTS: Product[] = [
  { key: 'standard', icon: 'i-home', label: 'STANDARD', finalLabel: 'STANDARD', quoteRouteKey: 'getHomeQuote' },
  { key: 'condo', icon: 'i-layers', label: 'CONDO', finalLabel: 'CONDO', quoteRouteKey: 'getHomeQuote' },
  { key: 'landlord', icon: 'i-briefcase', label: 'LANDLORD', finalLabel: 'LANDLORD', quoteRouteKey: 'getHomeQuote' },
  { key: 'mobile-home', icon: 'i-home', label: 'MOBILE_HOME', finalLabel: 'MOBILE_HOME', quoteRouteKey: 'getHomeQuote' },
  { key: 'renters', icon: 'i-users', label: 'RENTERS', finalLabel: 'RENTERS', quoteRouteKey: 'getHomeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

/** Life Insurance page: kind of life coverage. */
export const LIFE_PRODUCTS: Product[] = [
  { key: 'term-life', icon: 'i-cal', label: 'TERM', finalLabel: 'TERM', quoteRouteKey: 'getLifeQuote' },
  { key: 'whole-life', icon: 'i-shield', label: 'WHOLE', finalLabel: 'WHOLE', quoteRouteKey: 'getLifeQuote' },
  { key: 'universal-life', icon: 'i-layers', label: 'UNIVERSAL', finalLabel: 'UNIVERSAL', quoteRouteKey: 'getLifeQuote' },
  { key: 'final-expense', icon: 'i-heart-hand', label: 'FINAL', finalLabel: 'FINAL', quoteRouteKey: 'getLifeQuote' },
  { key: 'group-life', icon: 'i-users', label: 'GROUP', finalLabel: 'GROUP', quoteRouteKey: 'getLifeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getLifeQuote' },
];

/** Term Life Insurance page: kind of term policy. */
export const TERM_PRODUCTS: Product[] = [
  { key: 'level', icon: 'i-layers', label: 'LEVEL', finalLabel: 'LEVEL', quoteRouteKey: 'getLifeQuote' },
  { key: 'return-of-premium-rop', icon: 'i-dollar', label: 'ROP', finalLabel: 'ROP', quoteRouteKey: 'getLifeQuote' },
  { key: 'convertible', icon: 'i-route', label: 'CONVERTIBLE', finalLabel: 'CONVERTIBLE', quoteRouteKey: 'getLifeQuote' },
  { key: 'decreasing', icon: 'i-chart', label: 'DECREASING', finalLabel: 'DECREASING', quoteRouteKey: 'getLifeQuote' },
  { key: 'renewable', icon: 'i-cal', label: 'RENEWABLE', finalLabel: 'RENEWABLE', quoteRouteKey: 'getLifeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getLifeQuote' },
];

/** Whole Life Insurance page: kind of whole life policy. */
export const WHOLE_PRODUCTS: Product[] = [
  { key: 'traditional', icon: 'i-shield', label: 'TRADITIONAL', finalLabel: 'TRADITIONAL', quoteRouteKey: 'getLifeQuote' },
  { key: 'participating', icon: 'i-chart', label: 'PARTICIPATING', finalLabel: 'PARTICIPATING', quoteRouteKey: 'getLifeQuote' },
  { key: 'limited-pay', icon: 'i-clock', label: 'LIMITED', finalLabel: 'LIMITED', quoteRouteKey: 'getLifeQuote' },
  { key: 'single-premium', icon: 'i-dollar', label: 'SINGLE', finalLabel: 'SINGLE', quoteRouteKey: 'getLifeQuote' },
  { key: 'guaranteed-issue', icon: 'i-shield', label: 'GUARANTEED', finalLabel: 'GUARANTEED', quoteRouteKey: 'getLifeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getLifeQuote' },
];

/** Universal Life Insurance page: kind of universal life policy (five tiles). */
export const UNIVERSAL_PRODUCTS: Product[] = [
  { key: 'guaranteed-gul', icon: 'i-shield', label: 'GUL', finalLabel: 'GUL', quoteRouteKey: 'getLifeQuote' },
  { key: 'indexed-iul', icon: 'i-chart', label: 'IUL', finalLabel: 'IUL', quoteRouteKey: 'getLifeQuote' },
  { key: 'current-assumption', icon: 'i-chart', label: 'CURRENT', finalLabel: 'CURRENT', quoteRouteKey: 'getLifeQuote' },
  { key: 'survivorship', icon: 'i-users', label: 'SURVIVORSHIP', finalLabel: 'SURVIVORSHIP', quoteRouteKey: 'getLifeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getLifeQuote' },
];

/** Final Expense Insurance page: kind of final expense policy. */
export const FINAL_PRODUCTS: Product[] = [
  { key: 'simplified-issue', icon: 'i-doc', label: 'SIMPLIFIED', finalLabel: 'SIMPLIFIED', quoteRouteKey: 'getLifeQuote' },
  { key: 'guaranteed-issue', icon: 'i-shield', label: 'GUARANTEED', finalLabel: 'GUARANTEED', quoteRouteKey: 'getLifeQuote' },
  { key: 'graded-benefit', icon: 'i-layers', label: 'GRADED', finalLabel: 'GRADED', quoteRouteKey: 'getLifeQuote' },
  { key: 'level-benefit', icon: 'i-layers', label: 'LEVEL', finalLabel: 'LEVEL', quoteRouteKey: 'getLifeQuote' },
  { key: 'pre-need-funeral', icon: 'i-heart-hand', label: 'PRENEED', finalLabel: 'PRENEED', quoteRouteKey: 'getLifeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getLifeQuote' },
];

/** Group Life Insurance page: kind of group life coverage. */
export const GROUP_PRODUCTS: Product[] = [
  { key: 'basic-term-life', icon: 'i-shield', label: 'BASIC', finalLabel: 'BASIC', quoteRouteKey: 'getLifeQuote' },
  { key: 'voluntary-supplemental', icon: 'i-plus', label: 'VOLUNTARY', finalLabel: 'VOLUNTARY', quoteRouteKey: 'getLifeQuote' },
  { key: 'dependent-life', icon: 'i-users', label: 'DEPENDENT', finalLabel: 'DEPENDENT', quoteRouteKey: 'getLifeQuote' },
  { key: 'ad-d', icon: 'i-alert', label: 'ADD', finalLabel: 'ADD', quoteRouteKey: 'getLifeQuote' },
  { key: 'group-universal-life', icon: 'i-users', label: 'GUL', finalLabel: 'GUL', quoteRouteKey: 'getLifeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getLifeQuote' },
];

/** Variable Life Insurance page: kind of variable policy. */
export const VARIABLE_PRODUCTS: Product[] = [
  { key: 'variable-universal-life-vul', icon: 'i-chart', label: 'VUL', finalLabel: 'VUL', quoteRouteKey: 'getLifeQuote' },
  { key: 'variable-whole-life', icon: 'i-chart', label: 'VWL', finalLabel: 'VWL', quoteRouteKey: 'getLifeQuote' },
  { key: 'survivorship-variable-life', icon: 'i-users', label: 'SURVIVORSHIP', finalLabel: 'SURVIVORSHIP', quoteRouteKey: 'getLifeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getLifeQuote' },
];

/** Health Insurance page: kind of health coverage. */
export const HEALTH_PRODUCTS: Product[] = [
  { key: 'individual-family', icon: 'i-user', label: 'INDIVIDUAL', finalLabel: 'INDIVIDUAL', quoteRouteKey: 'getHealthQuote' },
  { key: 'medicare-supplement', icon: 'i-heart-hand', label: 'MEDICARE', finalLabel: 'MEDICARE', quoteRouteKey: 'getHealthQuote' },
  { key: 'short-term', icon: 'i-clock', label: 'SHORT', finalLabel: 'SHORT', quoteRouteKey: 'getHealthQuote' },
  { key: 'dental-vision', icon: 'i-health', label: 'DENTAL', finalLabel: 'DENTAL', quoteRouteKey: 'getHealthQuote' },
  { key: 'group-employer', icon: 'i-briefcase', label: 'GROUP', finalLabel: 'GROUP', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** Individual Health Insurance page: plan type. */
export const INDIVIDUAL_PRODUCTS: Product[] = [
  { key: 'hmo', icon: 'i-layers', label: 'HMO', finalLabel: 'HMO', quoteRouteKey: 'getHealthQuote' },
  { key: 'ppo', icon: 'i-layers', label: 'PPO', finalLabel: 'PPO', quoteRouteKey: 'getHealthQuote' },
  { key: 'epo', icon: 'i-layers', label: 'EPO', finalLabel: 'EPO', quoteRouteKey: 'getHealthQuote' },
  { key: 'hsa-eligible-plan', icon: 'i-layers', label: 'HSA', finalLabel: 'HSA', quoteRouteKey: 'getHealthQuote' },
  { key: 'short-term', icon: 'i-clock', label: 'SHORT', finalLabel: 'SHORT', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** Family Health Insurance page: plan type. */
export const FAMILY_PRODUCTS: Product[] = [
  { key: 'hmo', icon: 'i-layers', label: 'HMO', finalLabel: 'HMO', quoteRouteKey: 'getHealthQuote' },
  { key: 'ppo', icon: 'i-layers', label: 'PPO', finalLabel: 'PPO', quoteRouteKey: 'getHealthQuote' },
  { key: 'epo', icon: 'i-layers', label: 'EPO', finalLabel: 'EPO', quoteRouteKey: 'getHealthQuote' },
  { key: 'hsa-eligible-plan', icon: 'i-layers', label: 'HSA', finalLabel: 'HSA', quoteRouteKey: 'getHealthQuote' },
  { key: 'children-s-medicaid-chip', icon: 'i-users', label: 'CHIP', finalLabel: 'CHIP', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** ACA Marketplace Plans page: metal tier. */
export const ACA_PRODUCTS: Product[] = [
  { key: 'bronze', icon: 'i-layers', label: 'BRONZE', finalLabel: 'BRONZE', quoteRouteKey: 'getHealthQuote' },
  { key: 'silver', icon: 'i-layers', label: 'SILVER', finalLabel: 'SILVER', quoteRouteKey: 'getHealthQuote' },
  { key: 'gold', icon: 'i-layers', label: 'GOLD', finalLabel: 'GOLD', quoteRouteKey: 'getHealthQuote' },
  { key: 'platinum', icon: 'i-layers', label: 'PLATINUM', finalLabel: 'PLATINUM', quoteRouteKey: 'getHealthQuote' },
  { key: 'catastrophic', icon: 'i-layers', label: 'CATASTROPHIC', finalLabel: 'CATASTROPHIC', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** Dental & Vision page: coverage wanted. */
export const DENTAL_PRODUCTS: Product[] = [
  { key: 'dental-only', icon: 'i-health', label: 'DENTAL', finalLabel: 'DENTAL', quoteRouteKey: 'getHealthQuote' },
  { key: 'vision-only', icon: 'i-search', label: 'VISION', finalLabel: 'VISION', quoteRouteKey: 'getHealthQuote' },
  { key: 'dental-vision', icon: 'i-health', label: 'BOTH', finalLabel: 'BOTH', quoteRouteKey: 'getHealthQuote' },
  { key: 'family-plan', icon: 'i-users', label: 'FAMILY', finalLabel: 'FAMILY', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** Travel Health page: trip or traveler type. */
export const TRAVEL_PRODUCTS: Product[] = [
  { key: 'single-trip', icon: 'i-globe', label: 'SINGLE', finalLabel: 'SINGLE', quoteRouteKey: 'getHealthQuote' },
  { key: 'annual-multi-trip', icon: 'i-globe', label: 'ANNUAL', finalLabel: 'ANNUAL', quoteRouteKey: 'getHealthQuote' },
  { key: 'long-stay-abroad', icon: 'i-globe', label: 'LONG', finalLabel: 'LONG', quoteRouteKey: 'getHealthQuote' },
  { key: 'visitors-to-the-us', icon: 'i-globe', label: 'VISITORS', finalLabel: 'VISITORS', quoteRouteKey: 'getHealthQuote' },
  { key: 'group', icon: 'i-briefcase', label: 'GROUP', finalLabel: 'GROUP', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** Surety Bonds page: bond types. All go to the surety bond quote page. */
export const SURETY_PRODUCTS: Product[] = [
  { key: 'license-permit', icon: 'i-id', label: 'LICENSE', finalLabel: 'LICENSE', quoteRouteKey: 'getSuretyQuote' },
  { key: 'contract-construction', icon: 'i-briefcase', label: 'CONTRACT', finalLabel: 'CONTRACT', quoteRouteKey: 'getSuretyQuote' },
  { key: 'court-probate', icon: 'i-scale', label: 'COURT', finalLabel: 'COURT', quoteRouteKey: 'getSuretyQuote' },
  { key: 'notary', icon: 'i-scale', label: 'NOTARY', finalLabel: 'NOTARY', quoteRouteKey: 'getSuretyQuote' },
  { key: 'fidelity', icon: 'i-users', label: 'FIDELITY', finalLabel: 'FIDELITY', quoteRouteKey: 'getSuretyQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getSuretyQuote' },
];

/** Contract Bonds page: bid, performance, payment, maintenance, subdivision. */
export const CONTRACT_BOND_PRODUCTS: Product[] = [
  { key: 'bid-bond', icon: 'i-doc', label: 'BID', finalLabel: 'BID', quoteRouteKey: 'getSuretyQuote' },
  { key: 'performance-bond', icon: 'i-shield', label: 'PERFORMANCE', finalLabel: 'PERFORMANCE', quoteRouteKey: 'getSuretyQuote' },
  { key: 'payment-bond', icon: 'i-dollar', label: 'PAYMENT', finalLabel: 'PAYMENT', quoteRouteKey: 'getSuretyQuote' },
  { key: 'maintenance-bond', icon: 'i-wrench', label: 'MAINTENANCE', finalLabel: 'MAINTENANCE', quoteRouteKey: 'getSuretyQuote' },
  { key: 'subdivision-bond', icon: 'i-home', label: 'SUBDIVISION', finalLabel: 'SUBDIVISION', quoteRouteKey: 'getSuretyQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getSuretyQuote' },
];

/** Bid Bonds page: project types. */
export const BID_BOND_PRODUCTS: Product[] = [
  { key: 'public-project', icon: 'i-scale', label: 'PUBLIC', finalLabel: 'PUBLIC', quoteRouteKey: 'getSuretyQuote' },
  { key: 'private-project', icon: 'i-briefcase', label: 'PRIVATE', finalLabel: 'PRIVATE', quoteRouteKey: 'getSuretyQuote' },
  { key: 'federal-project', icon: 'i-shield', label: 'FEDERAL', finalLabel: 'FEDERAL', quoteRouteKey: 'getSuretyQuote' },
  { key: 'city-county-project', icon: 'i-pin', label: 'CITY_COUNTY', finalLabel: 'CITY_COUNTY', quoteRouteKey: 'getSuretyQuote' },
  { key: 'subcontract', icon: 'i-users', label: 'SUBCONTRACT', finalLabel: 'SUBCONTRACT', quoteRouteKey: 'getSuretyQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getSuretyQuote' },
];

/** Performance & Payment Bonds page: project types. */
export const PERF_PAY_BOND_PRODUCTS: Product[] = [
  { key: 'federal-project-miller-act', icon: 'i-shield', label: 'FEDERAL', finalLabel: 'FEDERAL', quoteRouteKey: 'getSuretyQuote' },
  { key: 'state-or-local-project-little-miller-act', icon: 'i-scale', label: 'STATE_LOCAL', finalLabel: 'STATE_LOCAL', quoteRouteKey: 'getSuretyQuote' },
  { key: 'subdivision', icon: 'i-home', label: 'SUBDIVISION', finalLabel: 'SUBDIVISION', quoteRouteKey: 'getSuretyQuote' },
  { key: 'site-improvement', icon: 'i-wrench', label: 'SITE', finalLabel: 'SITE', quoteRouteKey: 'getSuretyQuote' },
  { key: 'supply-and-material', icon: 'i-briefcase', label: 'SUPPLY', finalLabel: 'SUPPLY', quoteRouteKey: 'getSuretyQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getSuretyQuote' },
];
/** Commercial Surety Bonds page: bond types. */
export const COMMERCIAL_BOND_PRODUCTS: Product[] = [
  { key: 'license-and-permit', icon: 'i-id', label: 'LICENSE', finalLabel: 'LICENSE', quoteRouteKey: 'getSuretyQuote' },
  { key: 'notary', icon: 'i-scale', label: 'NOTARY', finalLabel: 'NOTARY', quoteRouteKey: 'getSuretyQuote' },
  { key: 'court-and-probate', icon: 'i-scale', label: 'COURT', finalLabel: 'COURT', quoteRouteKey: 'getSuretyQuote' },
  { key: 'fidelity', icon: 'i-users', label: 'FIDELITY', finalLabel: 'FIDELITY', quoteRouteKey: 'getSuretyQuote' },
  { key: 'public-official', icon: 'i-user', label: 'PUBLIC_OFFICIAL', finalLabel: 'PUBLIC_OFFICIAL', quoteRouteKey: 'getSuretyQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getSuretyQuote' },
];

/** Pet Insurance page: hero and final quote tiles. */
export const PET_PRODUCTS: Product[] = [
  { key: 'accident-only', icon: 'i-alert', label: 'ACCIDENT', finalLabel: 'ACCIDENT', quoteRouteKey: 'getAQuote' },
  { key: 'accident-and-illness', icon: 'i-health', label: 'ACCIDENT_ILLNESS', finalLabel: 'ACCIDENT_ILLNESS', quoteRouteKey: 'getAQuote' },
  { key: 'accident-illness-wellness', icon: 'i-shield', label: 'WELLNESS', finalLabel: 'WELLNESS', quoteRouteKey: 'getAQuote' },
  { key: 'multiple-pets', icon: 'i-users', label: 'MULTI', finalLabel: 'MULTI', quoteRouteKey: 'getAQuote' },
  { key: 'exotic-pet', icon: 'i-heart', label: 'EXOTIC', finalLabel: 'EXOTIC', quoteRouteKey: 'getAQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAQuote' },
];

/** Identity Theft Protection page: hero and final quote tiles. */
export const IDENTITY_PRODUCTS: Product[] = [
  { key: 'home-or-renters-add-on', icon: 'i-home', label: 'ADDON', finalLabel: 'ADDON', quoteRouteKey: 'getAQuote' },
  { key: 'standalone-policy', icon: 'i-shield', label: 'STANDALONE', finalLabel: 'STANDALONE', quoteRouteKey: 'getAQuote' },
  { key: 'family-plan', icon: 'i-users', label: 'FAMILY', finalLabel: 'FAMILY', quoteRouteKey: 'getAQuote' },
  { key: 'senior-coverage', icon: 'i-heart-hand', label: 'SENIOR', finalLabel: 'SENIOR', quoteRouteKey: 'getAQuote' },
  { key: 'child-identity-protection', icon: 'i-user', label: 'CHILD', finalLabel: 'CHILD', quoteRouteKey: 'getAQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAQuote' },
];

/** Title Insurance page: hero and final quote tiles. */
export const TITLE_PRODUCTS: Product[] = [
  { key: 'owners-policy', icon: 'i-home', label: 'OWNER', finalLabel: 'OWNER', quoteRouteKey: 'getAQuote' },
  { key: 'loan-policy', icon: 'i-dollar', label: 'LOAN', finalLabel: 'LOAN', quoteRouteKey: 'getAQuote' },
  { key: 'refinance', icon: 'i-doc', label: 'REFI', finalLabel: 'REFI', quoteRouteKey: 'getAQuote' },
  { key: 'commercial-property', icon: 'i-briefcase', label: 'COMMERCIAL', finalLabel: 'COMMERCIAL', quoteRouteKey: 'getAQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAQuote' },
];

/** Notary Bonds page: hero and final quote tiles. */
export const NOTARY_BOND_PRODUCTS: Product[] = [
  { key: 'traditional-notary-bond', icon: 'i-scale', label: 'TRADITIONAL', finalLabel: 'TRADITIONAL', quoteRouteKey: 'getSuretyQuote' },
  { key: 'online-notary-public', icon: 'i-scale', label: 'ONLINE', finalLabel: 'ONLINE', quoteRouteKey: 'getSuretyQuote' },
  { key: 'notary-bond-e-o', icon: 'i-scale', label: 'BOND_EO', finalLabel: 'BOND_EO', quoteRouteKey: 'getSuretyQuote' },
  { key: 'loan-signing-agent', icon: 'i-shield', label: 'LOAN_SIGNING', finalLabel: 'LOAN_SIGNING', quoteRouteKey: 'getSuretyQuote' },
  { key: 'renewal', icon: 'i-shield', label: 'RENEWAL', finalLabel: 'RENEWAL', quoteRouteKey: 'getSuretyQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getSuretyQuote' },
];

/** License & Permit Bonds page: hero and final quote tiles. */
export const LICENSE_PERMIT_BOND_PRODUCTS: Product[] = [
  { key: 'auto-dealer-txdmv', icon: 'i-car', label: 'AUTO_DEALER', finalLabel: 'AUTO_DEALER', quoteRouteKey: 'getSuretyQuote' },
  { key: 'tabc-conduct', icon: 'i-shield', label: 'TABC', finalLabel: 'TABC', quoteRouteKey: 'getSuretyQuote' },
  { key: 'debt-collector', icon: 'i-dollar', label: 'DEBT_COLLECTOR', finalLabel: 'DEBT_COLLECTOR', quoteRouteKey: 'getSuretyQuote' },
  { key: 'freight-broker-bmc-84', icon: 'i-globe', label: 'FREIGHT_BROKER', finalLabel: 'FREIGHT_BROKER', quoteRouteKey: 'getSuretyQuote' },
  { key: 'city-contractor-permit', icon: 'i-id', label: 'CITY_PERMIT', finalLabel: 'CITY_PERMIT', quoteRouteKey: 'getSuretyQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getSuretyQuote' },
];

/** Short-Term Health page: why coverage is needed. */
export const SHORTTERM_PRODUCTS: Product[] = [
  { key: 'between-jobs', icon: 'i-shield', label: 'BETWEEN', finalLabel: 'BETWEEN', quoteRouteKey: 'getHealthQuote' },
  { key: 'missed-open-enrollment', icon: 'i-shield', label: 'MISSED', finalLabel: 'MISSED', quoteRouteKey: 'getHealthQuote' },
  { key: 'waiting-for-job-coverage', icon: 'i-shield', label: 'JOB', finalLabel: 'JOB', quoteRouteKey: 'getHealthQuote' },
  { key: 'waiting-for-medicare', icon: 'i-heart-hand', label: 'MEDICARE', finalLabel: 'MEDICARE', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** Medicare Supplement (Medigap) page: plan letter. */
export const MEDIGAP_PRODUCTS: Product[] = [
  { key: 'plan-g', icon: 'i-heart-hand', label: 'G', finalLabel: 'G', quoteRouteKey: 'getHealthQuote' },
  { key: 'plan-n', icon: 'i-heart-hand', label: 'N', finalLabel: 'N', quoteRouteKey: 'getHealthQuote' },
  { key: 'plan-f', icon: 'i-heart-hand', label: 'F', finalLabel: 'F', quoteRouteKey: 'getHealthQuote' },
  { key: 'high-deductible-plan-g', icon: 'i-heart-hand', label: 'HDG', finalLabel: 'HDG', quoteRouteKey: 'getHealthQuote' },
  { key: 'plan-k', icon: 'i-shield', label: 'K', finalLabel: 'K', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** Small Business & Group Health page: plan type. */
export const SMALLBIZ_PRODUCTS: Product[] = [
  { key: 'group-health-plan', icon: 'i-briefcase', label: 'GROUP', finalLabel: 'GROUP', quoteRouteKey: 'getHealthQuote' },
  { key: 'level-funded', icon: 'i-layers', label: 'LEVEL', finalLabel: 'LEVEL', quoteRouteKey: 'getHealthQuote' },
  { key: 'ichra', icon: 'i-dollar', label: 'ICHRA', finalLabel: 'ICHRA', quoteRouteKey: 'getHealthQuote' },
  { key: 'qsehra', icon: 'i-dollar', label: 'QSEHRA', finalLabel: 'QSEHRA', quoteRouteKey: 'getHealthQuote' },
  { key: 'dental-vision', icon: 'i-health', label: 'DENTAL', finalLabel: 'DENTAL', quoteRouteKey: 'getHealthQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHealthQuote' },
];

/** Flood Insurance page: kind of property. */
export const FLOOD_PRODUCTS: Product[] = [
  { key: 'home', icon: 'i-home', label: 'HOME', finalLabel: 'HOME', quoteRouteKey: 'getHomeQuote' },
  { key: 'condo', icon: 'i-building', label: 'CONDO', finalLabel: 'CONDO', quoteRouteKey: 'getHomeQuote' },
  { key: 'renters', icon: 'i-key', label: 'RENTERS', finalLabel: 'RENTERS', quoteRouteKey: 'getHomeQuote' },
  { key: 'rental-property', icon: 'i-users', label: 'RENTAL', finalLabel: 'RENTAL', quoteRouteKey: 'getHomeQuote' },
  { key: 'business', icon: 'i-briefcase', label: 'BUSINESS', finalLabel: 'BUSINESS', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

/** Windstorm & Hail Insurance page: kind of property. */
export const WIND_PRODUCTS: Product[] = [
  { key: 'home', icon: 'i-home', label: 'HOME', finalLabel: 'HOME', quoteRouteKey: 'getHomeQuote' },
  { key: 'condo', icon: 'i-building', label: 'CONDO', finalLabel: 'CONDO', quoteRouteKey: 'getHomeQuote' },
  { key: 'rental-property', icon: 'i-key', label: 'RENTAL', finalLabel: 'RENTAL', quoteRouteKey: 'getHomeQuote' },
  { key: 'mobile-home', icon: 'i-trailer', label: 'MOBILE', finalLabel: 'MOBILE', quoteRouteKey: 'getHomeQuote' },
  { key: 'business', icon: 'i-briefcase', label: 'BUSINESS', finalLabel: 'BUSINESS', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

/** Renters Insurance page: what the renter wants covered. */
export const RENTERS_PRODUCTS: Product[] = [
  { key: 'personal-property', icon: 'i-key', label: 'PROPERTY', finalLabel: 'PROPERTY', quoteRouteKey: 'getHomeQuote' },
  { key: 'liability', icon: 'i-scale', label: 'LIABILITY', finalLabel: 'LIABILITY', quoteRouteKey: 'getHomeQuote' },
  { key: 'living-expenses', icon: 'i-cal', label: 'LIVING', finalLabel: 'LIVING', quoteRouteKey: 'getHomeQuote' },
  { key: 'valuables', icon: 'i-star', label: 'VALUABLES', finalLabel: 'VALUABLES', quoteRouteKey: 'getHomeQuote' },
  { key: 'umbrella', icon: 'i-umbrella', label: 'UMBRELLA', finalLabel: 'UMBRELLA', quoteRouteKey: 'getHomeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

/** Condo Insurance page: type of condo. */
export const CONDO_PRODUCTS: Product[] = [
  { key: 'high-rise', icon: 'i-building', label: 'HIGH_RISE', finalLabel: 'HIGH_RISE', quoteRouteKey: 'getHomeQuote' },
  { key: 'low-rise', icon: 'i-home', label: 'LOW_RISE', finalLabel: 'LOW_RISE', quoteRouteKey: 'getHomeQuote' },
  { key: 'townhouse', icon: 'i-key', label: 'TOWNHOUSE', finalLabel: 'TOWNHOUSE', quoteRouteKey: 'getHomeQuote' },
  { key: 'loft', icon: 'i-layers', label: 'LOFT', finalLabel: 'LOFT', quoteRouteKey: 'getHomeQuote' },
  { key: 'waterfront', icon: 'i-wave', label: 'WATERFRONT', finalLabel: 'WATERFRONT', quoteRouteKey: 'getHomeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

/** Manufactured & Mobile Home Insurance page: type of home. */
export const MOBILE_HOME_PRODUCTS: Product[] = [
  { key: 'single-wide', icon: 'i-trailer', label: 'SINGLE', finalLabel: 'SINGLE', quoteRouteKey: 'getHomeQuote' },
  { key: 'double-wide', icon: 'i-home', label: 'DOUBLE', finalLabel: 'DOUBLE', quoteRouteKey: 'getHomeQuote' },
  { key: 'triple-wide', icon: 'i-layers', label: 'TRIPLE', finalLabel: 'TRIPLE', quoteRouteKey: 'getHomeQuote' },
  { key: 'modular', icon: 'i-building', label: 'MODULAR', finalLabel: 'MODULAR', quoteRouteKey: 'getHomeQuote' },
  { key: 'park-model', icon: 'i-pin', label: 'PARK', finalLabel: 'PARK', quoteRouteKey: 'getHomeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

/** Landlord Insurance page: type of rental. */
export const LANDLORD_PRODUCTS: Product[] = [
  { key: 'single-family', icon: 'i-home', label: 'SINGLE_FAMILY', finalLabel: 'SINGLE_FAMILY', quoteRouteKey: 'getHomeQuote' },
  { key: 'duplex-fourplex', icon: 'i-building', label: 'DUPLEX', finalLabel: 'DUPLEX', quoteRouteKey: 'getHomeQuote' },
  { key: 'condo-townhome', icon: 'i-key', label: 'CONDO', finalLabel: 'CONDO', quoteRouteKey: 'getHomeQuote' },
  { key: 'short-term', icon: 'i-cal', label: 'SHORT_TERM', finalLabel: 'SHORT_TERM', quoteRouteKey: 'getHomeQuote' },
  { key: 'five-plus', icon: 'i-layers', label: 'FIVE_PLUS', finalLabel: 'FIVE_PLUS', quoteRouteKey: 'getHomeQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

export const EARTHQUAKE_PRODUCTS: Product[] = [
  { key: 'homeowner', icon: 'i-home', label: 'HOMEOWNER', finalLabel: 'HOMEOWNER', quoteRouteKey: 'getHomeQuote' },
  { key: 'renter', icon: 'i-key', label: 'RENTER', finalLabel: 'RENTER', quoteRouteKey: 'getHomeQuote' },
  { key: 'condo-owner', icon: 'i-building', label: 'CONDO', finalLabel: 'CONDO', quoteRouteKey: 'getHomeQuote' },
  { key: 'landlord', icon: 'i-layers', label: 'LANDLORD', finalLabel: 'LANDLORD', quoteRouteKey: 'getHomeQuote' },
  { key: 'business', icon: 'i-briefcase', label: 'BUSINESS', finalLabel: 'BUSINESS', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getHomeQuote' },
];

export const COMMERCIAL_HUB_PRODUCTS: Product[] = [
  { key: 'general-liability', icon: 'i-shield', label: 'GENERAL_LIABILITY', finalLabel: 'GENERAL_LIABILITY', quoteRouteKey: 'getCommercialQuote' },
  { key: 'bop', icon: 'i-briefcase', label: 'BOP', finalLabel: 'BOP', quoteRouteKey: 'getCommercialQuote' },
  { key: 'commercial-auto', icon: 'i-truck', label: 'COMMERCIAL_AUTO', finalLabel: 'COMMERCIAL_AUTO', quoteRouteKey: 'getCommercialQuote' },
  { key: 'workers-comp', icon: 'i-users', label: 'WORKERS_COMP', finalLabel: 'WORKERS_COMP', quoteRouteKey: 'getCommercialQuote' },
  { key: 'professional-liability', icon: 'i-scale', label: 'PROFESSIONAL_LIABILITY', finalLabel: 'PROFESSIONAL_LIABILITY', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const GL_PRODUCTS: Product[] = [
  { key: 'contractor', icon: 'i-wrench', label: 'CONTRACTOR', finalLabel: 'CONTRACTOR', quoteRouteKey: 'getCommercialQuote' },
  { key: 'retail-products', icon: 'i-cargo', label: 'RETAIL', finalLabel: 'RETAIL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'restaurant-bar', icon: 'i-food', label: 'RESTAURANT', finalLabel: 'RESTAURANT', quoteRouteKey: 'getCommercialQuote' },
  { key: 'office-professional', icon: 'i-briefcase', label: 'OFFICE', finalLabel: 'OFFICE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'home-based', icon: 'i-home', label: 'HOME_BASED', finalLabel: 'HOME_BASED', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const BOP_PRODUCTS: Product[] = [
  { key: 'retail-store', icon: 'i-cargo', label: 'RETAIL', finalLabel: 'RETAIL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'restaurant-cafe', icon: 'i-food', label: 'RESTAURANT', finalLabel: 'RESTAURANT', quoteRouteKey: 'getCommercialQuote' },
  { key: 'office-professional', icon: 'i-briefcase', label: 'OFFICE', finalLabel: 'OFFICE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'contractor-trades', icon: 'i-wrench', label: 'CONTRACTOR', finalLabel: 'CONTRACTOR', quoteRouteKey: 'getCommercialQuote' },
  { key: 'tech-it', icon: 'i-globe', label: 'TECH', finalLabel: 'TECH', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const WC_PRODUCTS: Product[] = [
  { key: 'contractor-trades', icon: 'i-wrench', label: 'CONTRACTOR', finalLabel: 'CONTRACTOR', quoteRouteKey: 'getCommercialQuote' },
  { key: 'restaurant-retail', icon: 'i-food', label: 'RESTAURANT', finalLabel: 'RESTAURANT', quoteRouteKey: 'getCommercialQuote' },
  { key: 'office-professional', icon: 'i-briefcase', label: 'OFFICE', finalLabel: 'OFFICE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'trucking-delivery', icon: 'i-truck', label: 'TRUCKING', finalLabel: 'TRUCKING', quoteRouteKey: 'getCommercialQuote' },
  { key: 'healthcare', icon: 'i-heart', label: 'HEALTHCARE', finalLabel: 'HEALTHCARE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const CP_PRODUCTS: Product[] = [
  { key: 'building', icon: 'i-building', label: 'BUILDING', finalLabel: 'BUILDING', quoteRouteKey: 'getCommercialQuote' },
  { key: 'business-property', icon: 'i-cargo', label: 'PROPERTY', finalLabel: 'PROPERTY', quoteRouteKey: 'getCommercialQuote' },
  { key: 'business-income', icon: 'i-dollar', label: 'INCOME', finalLabel: 'INCOME', quoteRouteKey: 'getCommercialQuote' },
  { key: 'equipment-breakdown', icon: 'i-gear', label: 'EQUIPMENT', finalLabel: 'EQUIPMENT', quoteRouteKey: 'getCommercialQuote' },
  { key: 'tools-equipment', icon: 'i-wrench', label: 'TOOLS', finalLabel: 'TOOLS', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const CA_PRODUCTS: Product[] = [
  { key: 'business-vehicle', icon: 'i-car', label: 'VEHICLE', finalLabel: 'VEHICLE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'work-truck', icon: 'i-pickup', label: 'TRUCK', finalLabel: 'TRUCK', quoteRouteKey: 'getCommercialQuote' },
  { key: 'delivery-van', icon: 'i-van', label: 'VAN', finalLabel: 'VAN', quoteRouteKey: 'getCommercialQuote' },
  { key: 'fleet', icon: 'i-layers', label: 'FLEET', finalLabel: 'FLEET', quoteRouteKey: 'getCommercialQuote' },
  { key: 'hired-non-owned', icon: 'i-key', label: 'HIRED', finalLabel: 'HIRED', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const PL_PRODUCTS: Product[] = [
  { key: 'technology', icon: 'i-gear', label: 'TECH', finalLabel: 'TECH', quoteRouteKey: 'getCommercialQuote' },
  { key: 'healthcare', icon: 'i-health', label: 'HEALTH', finalLabel: 'HEALTH', quoteRouteKey: 'getCommercialQuote' },
  { key: 'real-estate', icon: 'i-home', label: 'REAL_ESTATE', finalLabel: 'REAL_ESTATE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'legal', icon: 'i-gavel', label: 'LEGAL', finalLabel: 'LEGAL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'financial-services', icon: 'i-dollar', label: 'FINANCIAL', finalLabel: 'FINANCIAL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const EPLI_PRODUCTS: Product[] = [
  { key: 'wrongful-termination', icon: 'i-doc', label: 'WRONGFUL', finalLabel: 'WRONGFUL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'harassment', icon: 'i-alert', label: 'HARASSMENT', finalLabel: 'HARASSMENT', quoteRouteKey: 'getCommercialQuote' },
  { key: 'discrimination', icon: 'i-scale', label: 'DISCRIMINATION', finalLabel: 'DISCRIMINATION', quoteRouteKey: 'getCommercialQuote' },
  { key: 'retaliation', icon: 'i-gavel', label: 'RETALIATION', finalLabel: 'RETALIATION', quoteRouteKey: 'getCommercialQuote' },
  { key: 'failure-to-hire-promote', icon: 'i-user', label: 'HIRE', finalLabel: 'HIRE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const CYBER_PRODUCTS: Product[] = [
  { key: 'data-breach', icon: 'i-alert', label: 'BREACH', finalLabel: 'BREACH', quoteRouteKey: 'getCommercialQuote' },
  { key: 'ransomware', icon: 'i-key', label: 'RANSOMWARE', finalLabel: 'RANSOMWARE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'business-interruption', icon: 'i-clock', label: 'INTERRUPTION', finalLabel: 'INTERRUPTION', quoteRouteKey: 'getCommercialQuote' },
  { key: 'network-security', icon: 'i-shield', label: 'NETWORK', finalLabel: 'NETWORK', quoteRouteKey: 'getCommercialQuote' },
  { key: 'media-liability', icon: 'i-globe', label: 'MEDIA', finalLabel: 'MEDIA', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const BUILDERS_PRODUCTS: Product[] = [
  { key: 'new-home', icon: 'i-home', label: 'NEW_HOME', finalLabel: 'NEW_HOME', quoteRouteKey: 'getCommercialQuote' },
  { key: 'commercial-construction', icon: 'i-building', label: 'COMMERCIAL', finalLabel: 'COMMERCIAL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'renovation-remodeling', icon: 'i-wrench', label: 'RENOVATION', finalLabel: 'RENOVATION', quoteRouteKey: 'getCommercialQuote' },
  { key: 'installation', icon: 'i-gear', label: 'INSTALLATION', finalLabel: 'INSTALLATION', quoteRouteKey: 'getCommercialQuote' },
  { key: 'vacant-land-lot', icon: 'i-pin', label: 'LAND', finalLabel: 'LAND', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const DO_PRODUCTS: Product[] = [
  { key: 'side-a', icon: 'i-user', label: 'SIDE_A', finalLabel: 'SIDE_A', quoteRouteKey: 'getCommercialQuote' },
  { key: 'side-b', icon: 'i-dollar', label: 'SIDE_B', finalLabel: 'SIDE_B', quoteRouteKey: 'getCommercialQuote' },
  { key: 'side-c', icon: 'i-building', label: 'SIDE_C', finalLabel: 'SIDE_C', quoteRouteKey: 'getCommercialQuote' },
  { key: 'epl-endorsement', icon: 'i-users', label: 'EPL', finalLabel: 'EPL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'fiduciary-liability', icon: 'i-scale', label: 'FIDUCIARY', finalLabel: 'FIDUCIARY', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const IM_PRODUCTS: Product[] = [
  { key: 'contractors-equipment', icon: 'i-wrench', label: 'CONTRACTOR', finalLabel: 'CONTRACTOR', quoteRouteKey: 'getCommercialQuote' },
  { key: 'installation', icon: 'i-building', label: 'INSTALLATION', finalLabel: 'INSTALLATION', quoteRouteKey: 'getCommercialQuote' },
  { key: 'motor-truck-cargo', icon: 'i-truck', label: 'CARGO', finalLabel: 'CARGO', quoteRouteKey: 'getCommercialQuote' },
  { key: 'bailees-customer', icon: 'i-users', label: 'BAILEE', finalLabel: 'BAILEE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'edp', icon: 'i-gear', label: 'EDP', finalLabel: 'EDP', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const CU_PRODUCTS: Product[] = [
  { key: 'true-umbrella', icon: 'i-umbrella', label: 'TRUE', finalLabel: 'TRUE', quoteRouteKey: 'getCommercialQuote' },
  { key: 'excess-follow-form', icon: 'i-layers', label: 'EXCESS', finalLabel: 'EXCESS', quoteRouteKey: 'getCommercialQuote' },
  { key: 'over-general-liability', icon: 'i-shield', label: 'GL', finalLabel: 'GL', quoteRouteKey: 'getCommercialQuote' },
  { key: 'over-commercial-auto', icon: 'i-truck', label: 'AUTO', finalLabel: 'AUTO', quoteRouteKey: 'getCommercialQuote' },
  { key: 'over-employers-liability', icon: 'i-users', label: 'EMPLOYER', finalLabel: 'EMPLOYER', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getCommercialQuote' },
];

export const UMBRELLA_PRODUCTS: Product[] = [
  { key: 'homeowner', icon: 'i-home', label: 'HOMEOWNER', finalLabel: 'HOMEOWNER', quoteRouteKey: 'getAQuote' },
  { key: 'renter', icon: 'i-key', label: 'RENTER', finalLabel: 'RENTER', quoteRouteKey: 'getAQuote' },
  { key: 'landlord', icon: 'i-building', label: 'LANDLORD', finalLabel: 'LANDLORD', quoteRouteKey: 'getAQuote' },
  { key: 'teen-drivers', icon: 'i-car', label: 'TEEN', finalLabel: 'TEEN', quoteRouteKey: 'getAQuote' },
  { key: 'business', icon: 'i-briefcase', label: 'BUSINESS', finalLabel: 'BUSINESS', quoteRouteKey: 'getCommercialQuote' },
  { key: 'other', icon: 'i-more', label: 'OTHER', finalLabel: 'OTHER', quoteRouteKey: 'getAQuote' },
];

type Field = 'product' | 'name' | 'phone';

/**
 * Short quote form (products + name + phone) used on the home and insurance services pages.
 * Visitors can pick several products. One product continues to its own quote page; several
 * continue to the general quote page. Needs the product icons from the page's SVG sprite.
 */
@Component({
  selector: 'app-quote-form',
  standalone: false,
  templateUrl: './quote-form.html',
  styleUrl: './quote-form.scss',
})
export class QuoteForm implements OnInit {
  /** Prefix for input ids and names, e.g. "hero" gives #hero-name and name="hero-product". */
  @Input({ required: true }) formId!: string;
  /** The final form uses the final labels (e.g. Homeowners) and the SUBMIT_FINAL button. */
  @Input() variant: 'hero' | 'final' = 'hero';
  /** Translation namespace holding LEGEND, NAME, PHONE, SUBMIT_*, ERR_*, PRODUCTS.*, etc. */
  @Input() ns = 'HOME_PAGE.FORM';

  /** Product tiles; the page needs a sprite symbol for each icon. */
  @Input() products: Product[] = PRODUCTS;

  /** The first product starts selected; the visitor can untick it or add more. */
  selected: ProductKey[] = [];
  name = '';
  phone = '';
  errors: Partial<Record<Field, string>> = {};
  isSubmitting = false;

  constructor(
    private languageService: Language,
    private translate: TranslateService,
    private quoteLeadCaptureService: QuoteLeadCaptureService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private host: ElementRef<HTMLElement>,
  ) {}

  ngOnInit() {
    this.selected = [this.products[0].key];
  }

  key(suffix: string): string {
    return `${this.ns}.${suffix}`;
  }

  labelKey(p: Product): string {
    return this.key('PRODUCTS.' + (this.variant === 'final' ? p.finalLabel : p.label));
  }

  isSelected(key: ProductKey): boolean {
    return this.selected.includes(key);
  }

  toggleProduct(key: ProductKey) {
    this.selected = this.isSelected(key) ? this.selected.filter((p) => p !== key) : [...this.selected, key];
    if (this.selected.length) this.errors.product = undefined;
  }

  onNameInput(event: Event) {
    this.name = (event.target as HTMLInputElement).value;
    if (this.errors.name) this.validate(['name']);
  }

  onPhoneInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const d = this.digits(input.value).slice(0, 10);
    let out = d;
    if (d.length > 6) out = `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
    else if (d.length > 3) out = `(${d.slice(0, 3)}) ${d.slice(3)}`;
    input.value = out;
    this.phone = out;
    if (this.errors.phone) this.validate(['phone']);
  }

  onBlur(field: 'name' | 'phone') {
    if (this[field]) this.validate([field]);
  }

  async submit(event: Event) {
    event.preventDefault();
    if (this.isSubmitting) return;

    const invalid = this.validate();
    if (invalid.length) {
      this.host.nativeElement.querySelector<HTMLElement>(invalid[0])?.focus();
      return;
    }

    const selected = this.products.filter((p) => this.selected.includes(p.key));
    const label = selected.map((p) => this.translate.instant(this.labelKey(p))).join(', ');
    // Several products that share one quote page (e.g. Personal Car + SR-22) still go to that page.
    const routes = [...new Set(selected.map((p) => p.quoteRouteKey))];
    const quoteRouteKey = routes.length === 1 ? routes[0] : 'getAQuote';

    this.isSubmitting = true;
    try {
      const isSubmitted = await this.quoteLeadCaptureService.submitLead({
        selected_chip: label,
        full_name: this.name,
        phone_number: this.phone,
      });
      if (!isSubmitted) return;

      this.reset();
      await this.router.navigate(buildRoute(this.languageService, quoteRouteKey));
    } finally {
      this.isSubmitting = false;
      this.cdr.detectChanges();
    }
  }

  /** Returns selectors of the invalid fields, in page order. */
  private validate(only?: Field[]): string[] {
    const want = (f: Field) => !only || only.includes(f);
    const bad: string[] = [];
    const t = (suffix: string) => this.translate.instant(this.key(suffix));

    if (want('product')) {
      this.errors.product = this.selected.length ? undefined : t('ERR_PRODUCT');
      if (!this.selected.length) bad.push(`input[name="${this.formId}-product"]`);
    }
    if (want('name')) {
      this.errors.name = this.name.trim().length < 2 ? t('ERR_NAME') : undefined;
      if (this.errors.name) bad.push(`#${this.formId}-name`);
    }
    if (want('phone')) {
      const d = this.digits(this.phone);
      this.errors.phone = !d ? t('ERR_PHONE_EMPTY') : d.length !== 10 ? t('ERR_PHONE_INVALID') : undefined;
      if (this.errors.phone) bad.push(`#${this.formId}-phone`);
    }
    return bad;
  }

  private digits(value: string): string {
    return value.replace(/\D/g, '').replace(/^1(?=\d{10})/, '');
  }

  private reset() {
    this.selected = [this.products[0].key];
    this.name = '';
    this.phone = '';
    this.errors = {};
  }
}
