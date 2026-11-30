import { AfterViewInit, ChangeDetectorRef, Directive, ElementRef, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { Language } from '../../services/language';
import { buildRoute } from '../../components/header/header';

/**
 * A piece of translated text: plain, bold (`b`), highlighted (`hl`), a site link (`r` route key,
 * optional `f` fragment), an in-page link (`a` section id) or an external / tel: link (`h`).
 */
export interface Seg { t: string; b?: boolean; hl?: boolean; r?: string; f?: string; a?: string; h?: string; nf?: boolean }

/** A data table in the translations: caption, column headings and rows (first cell is the row heading). */
export interface Table { CAPTION: string; HEAD: string[]; ROWS: string[][] }

/**
 * Inline markup used in the page strings: **bold**, ==highlight==, [text](target) where target is
 * a route key (optionally `key#fragment`), `#section-id`, or an https:/tel:/mailto: URL.
 */
const MARKUP = /\*\*(.+?)\*\*|==(.+?)==|\[([^\]]+)\]\(([^)]+)\)/g;
const EMPTY_TABLE: Table = { CAPTION: '', HEAD: [], ROWS: [] };
const SITE = 'https://astateinsurance.com';

/**
 * Shared behaviour of the revamped auto pages (Auto Insurance, Car Insurance): translated content
 * with inline markup, "On this page" bar, sticky mobile bar, FAQ accordion and structured data.
 */
@Directive()
export abstract class AutoContentPage implements AfterViewInit, OnDestroy {
  /** Translation namespace, e.g. 'AUTO_PAGE'. */
  protected abstract readonly ns: string;
  /** Route key of this page. */
  protected abstract readonly pageRoute: string;
  /** Route keys of the breadcrumb trail, home first; labels come from `<ns>.BREADCRUMB.ITEMS`. */
  protected abstract readonly crumbRoutes: string[];
  /** Section ids in the "On this page" bar, in the order of `<ns>.OTP.ITEMS`. */
  abstract readonly otpIds: string[];
  protected abstract readonly serviceType: string;
  protected abstract readonly schemaId: string;

  /** "On this page" is open from 768px and collapsible on phones. */
  isTablet = true;
  otpOpen = true;
  faqOpen = 0;
  activeSection: string | null = null;
  showSticky = false;

  protected readonly isBrowser: boolean;
  private readonly valCache = new Map<string, any>();
  private readonly segCache = new Map<string, Seg[]>();
  private readonly subs = new Subscription();
  private stickyObserver?: IntersectionObserver;
  private spyObserver?: IntersectionObserver;
  private mq?: MediaQueryList;
  private readonly onMqChange = () => {
    this.isTablet = !!this.mq?.matches;
    this.otpOpen = this.isTablet;
    this.cdr.detectChanges();
  };

  constructor(
    public languageService: Language,
    protected translate: TranslateService,
    protected cdr: ChangeDetectorRef,
    protected host: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) platformId: object,
    @Inject(DOCUMENT) protected document: Document,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.subs.add(
      this.translate.onLangChange.subscribe(() => {
        this.valCache.clear();
        this.segCache.clear();
        this.addStructuredData();
      }),
    );
    // Subclass fields are not set yet inside this constructor.
    queueMicrotask(() => this.addStructuredData());
  }

  get currentLang(): 'en' | 'es' {
    return (this.languageService.getCurrentLanguage() as 'en' | 'es') || 'en';
  }

  route(page: string): string[] {
    return buildRoute(this.languageService, page);
  }

  /** Breadcrumb trail with labels; the last item is the current page. */
  get crumbs(): Array<{ label: string; route: string }> {
    const labels = this.list<string>(this.ns + '.BREADCRUMB.ITEMS');
    return this.crumbRoutes.map((route, i) => ({ route, label: labels[i] ?? '' }));
  }

  /**
   * A translated array or object (lists, tables); empty until the translations have loaded.
   * Cached because `instant()` returns a new object on every call, which would make *ngFor
   * rebuild the <details> on each change detection and undo their open state.
   */
  private val<T>(key: string): T | undefined {
    const cached = this.valCache.get(key);
    if (cached) return cached;
    const value = this.translate.instant(key);
    if (typeof value !== 'object' || value === null) return undefined;
    this.valCache.set(key, value);
    return value;
  }

  list<T = any>(key: string): T[] {
    const value = this.val<T[]>(key);
    return Array.isArray(value) ? value : [];
  }

  table(key: string): Table {
    const value = this.val<Table>(key);
    return value && Array.isArray(value.ROWS) ? value : EMPTY_TABLE;
  }

  /** Splits a translated string with inline markup into segments. */
  segs(value: string | undefined): Seg[] {
    if (!value) return [];
    let cached = this.segCache.get(value);
    if (cached) return cached;
    cached = [];
    let last = 0;
    for (const m of value.matchAll(MARKUP)) {
      if (m.index! > last) cached.push({ t: value.slice(last, m.index) });
      // A leading "!" on a URL marks a source link that gets rel="nofollow": [Insureon](!https://…)
      const nf = m[4]?.startsWith('!');
      const target = nf ? m[4].slice(1) : m[4];
      if (m[1] !== undefined) cached.push({ t: m[1], b: true });
      else if (m[2] !== undefined) cached.push({ t: m[2], hl: true });
      // A path ("/es/…") is a plain link: it can point at the other language's version of a page.
      else if (/^(https?:|tel:|mailto:|\/)/.test(target)) cached.push(nf ? { t: m[3], h: target, nf } : { t: m[3], h: target });
      else if (target.startsWith('#')) cached.push({ t: m[3], a: target.slice(1) });
      else {
        const [r, f] = target.split('#');
        cached.push({ t: m[3], r, f });
      }
      last = m.index! + m[0].length;
    }
    if (last < value.length) cached.push({ t: value.slice(last) });
    this.segCache.set(value, cached);
    return cached;
  }

  /** Yes/No table cells are written "Y:Yes" / "N:No" in the translations. */
  yn(cell: string): 'yes' | 'no' | null {
    return cell.startsWith('Y:') ? 'yes' : cell.startsWith('N:') ? 'no' : null;
  }

  /** The text of a translated string without its markup (for structured data). */
  plain(value: string | undefined): string {
    return this.segs(value).map((s) => s.t).join('');
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    this.mq = window.matchMedia('(min-width:768px)');
    this.mq.addEventListener('change', this.onMqChange);
    this.onMqChange();

    if (!('IntersectionObserver' in window)) return;

    // Sticky mobile bar: only while neither quote form nor the footer is on screen.
    const watched = [
      this.host.nativeElement.querySelector('#quote'),
      this.host.nativeElement.querySelector('#final-cta'),
      this.document.getElementById('footer'),
    ].filter((el): el is HTMLElement => !!el);
    const visible = new Set<Element>(watched);
    this.stickyObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      this.showSticky = visible.size === 0;
      this.cdr.detectChanges();
    });
    watched.forEach((el) => this.stickyObserver!.observe(el));

    // "On this page": highlight the section in the middle of the screen.
    this.spyObserver = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (!hit) return;
        this.activeSection = hit.target.id;
        this.cdr.detectChanges();
        this.scrollOtpLinkIntoView(hit.target.id);
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    this.otpIds.forEach((id) => {
      const el = this.host.nativeElement.querySelector(`#${id}`);
      if (el) this.spyObserver!.observe(el);
    });
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
    this.mq?.removeEventListener('change', this.onMqChange);
    this.stickyObserver?.disconnect();
    this.spyObserver?.disconnect();
    this.document.getElementById(this.schemaId)?.remove();
  }

  /** In-page links: scroll without changing the route. */
  goToSection(id: string, event: Event) {
    event.preventDefault();
    if (!this.isTablet) this.otpOpen = false;
    if (!this.isBrowser) return;
    setTimeout(() => this.host.nativeElement.querySelector(`#${id}`)?.scrollIntoView({ block: 'start' }));
  }

  /** "Get My Quote" buttons and the sticky bar scroll to the hero form. */
  goToQuote(event: Event) {
    event.preventDefault();
    if (!this.isBrowser) return;
    this.host.nativeElement.querySelector('#quote')?.scrollIntoView({ block: 'start' });
    setTimeout(() => {
      this.host.nativeElement.querySelector<HTMLElement>('input[name="hero-product"]')?.focus({ preventScroll: true });
    }, 350);
  }

  switchLanguage(lang: string, event: Event) {
    event.preventDefault();
    this.languageService.setLanguage(lang);
  }

  onOtpToggle(event: Event) {
    if (!this.isTablet) this.otpOpen = (event.target as HTMLDetailsElement).open;
  }

  /** One FAQ open at a time keeps the list short on phones. */
  onFaqToggle(index: number, event: Event) {
    const open = (event.target as HTMLDetailsElement).open;
    if (open) this.faqOpen = index;
    else if (this.faqOpen === index) this.faqOpen = -1;
  }

  private scrollOtpLinkIntoView(id: string) {
    if (!this.isTablet) return;
    const link = this.host.nativeElement.querySelector<HTMLElement>(`.otp a[href="#${id}"]`);
    const li = link?.parentElement;
    const ol = link?.closest('ol');
    if (!li || !ol) return;
    if (li.offsetLeft < ol.scrollLeft || li.offsetLeft + li.offsetWidth > ol.scrollLeft + ol.clientWidth) {
      ol.scrollLeft = li.offsetLeft - 24;
    }
  }

  // ---------- Structured data (rendered on the server for crawlers) ----------

  private url(page: string): string {
    const path = this.route(page).join('/').replace(/^\/+/, '');
    return `${SITE}/${path ? path + '/' : ''}`;
  }

  private addStructuredData() {
    const p = this.ns + '.';
    const faq = this.list<{ Q: string; A: string }>(p + 'FAQ.ITEMS');
    if (!faq.length) return; // translations not loaded yet; runs again on language change
    this.document.getElementById(this.schemaId)?.remove();

    const pageUrl = this.url(this.pageRoute);
    const t = (key: string) => this.translate.instant(p + key);
    const title = this.plain(t('HERO.TITLE'));
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': pageUrl + '#webpage',
          url: pageUrl,
          name: title,
          description: this.plain(t('HERO.LEAD')),
          inLanguage: this.currentLang === 'es' ? 'es-US' : 'en-US',
          isPartOf: { '@id': SITE + '/#website' },
          about: { '@id': pageUrl + '#service' },
          breadcrumb: { '@id': pageUrl + '#breadcrumb' },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': pageUrl + '#breadcrumb',
          itemListElement: this.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: this.url(c.route) })),
        },
        {
          '@type': 'Service',
          '@id': pageUrl + '#service',
          name: title.split(':')[0],
          serviceType: this.serviceType,
          provider: { '@type': 'InsuranceAgency', '@id': SITE + '/#agency', name: 'A-State Insurance', url: SITE + '/', telephone: '+1-713-357-7771' },
          areaServed: { '@type': 'State', name: 'Texas' },
          availableLanguage: ['en', 'es', 'hi'],
        },
        {
          '@type': 'FAQPage',
          '@id': pageUrl + '#faq',
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.Q, acceptedAnswer: { '@type': 'Answer', text: this.plain(f.A) } })),
        },
      ],
    };
    const script = this.document.createElement('script');
    script.id = this.schemaId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    this.document.head.appendChild(script);
  }
}
