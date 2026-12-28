import { booleanAttribute, Directive, ElementRef, HostListener, Input, OnDestroy, Renderer2 } from '@angular/core';

const DURATION = 320;
const EASING = 'cubic-bezier(.4, 0, .2, 1)';

/**
 * Opens and closes FAQ items (`<details>` inside `.faq`) with a smooth height animation. It takes over
 * the `[open]` binding, so when a page closes the previous question that one slides shut too.
 * Any other `<details>` ("On this page", ...) keeps the browser's normal behaviour.
 */
@Directive({ selector: 'details', standalone: false })
export class SmoothDetailsDirective implements OnDestroy {
  /** Where the item is heading: true while opening or open, false while closing or closed. */
  private expanded: boolean | null = null;
  private animation?: Animation;

  constructor(
    private host: ElementRef<HTMLDetailsElement>,
    private renderer: Renderer2,
  ) {}

  @Input({ transform: booleanAttribute })
  set open(value: boolean) {
    if (this.expanded === null || !this.isFaq()) {
      this.expanded = value;
      this.renderer.setProperty(this.host.nativeElement, 'open', value);
    } else if (value !== this.expanded) {
      this.slide(value);
    }
  }

  @HostListener('click', ['$event'])
  onClick(event: Event) {
    const summary = (event.target as Element).closest('summary');
    if (summary?.parentElement !== this.host.nativeElement || !this.isFaq()) return;
    event.preventDefault();
    this.slide(!this.expanded);
  }

  /** Keeps up when the browser opens an item itself, e.g. for "find in page". */
  @HostListener('toggle')
  onToggle() {
    if (!this.animation) this.expanded = this.host.nativeElement.open;
  }

  ngOnDestroy() {
    this.animation?.cancel();
  }

  private isFaq(): boolean {
    return !!this.host.nativeElement.closest('.faq');
  }

  private slide(open: boolean) {
    const el = this.host.nativeElement;
    const summary = el.querySelector<HTMLElement>(':scope > summary');
    const from = el.offsetHeight; // the current height, also halfway through an animation
    this.animation?.cancel();
    this.animation = undefined;
    this.expanded = open;

    // The page listens to `toggle` to close the previous question; reopening an item that is still
    // sliding shut does not fire it, because the element never stopped being open.
    if (open && el.open) el.dispatchEvent(new Event('toggle'));
    if (open) el.open = true;

    // The plus sign turns back as soon as the item starts to close.
    const icon = summary?.querySelector<HTMLElement>('.pm');
    if (icon) icon.style.transform = open ? '' : 'none';

    const finish = () => {
      this.animation = undefined;
      el.style.overflow = '';
      if (!open) el.open = false;
      if (icon) icon.style.transform = '';
    };
    if (!summary || !el.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    const borders = el.offsetHeight - el.clientHeight;
    const to = open ? el.offsetHeight : summary.offsetHeight + borders;
    el.style.overflow = 'hidden';
    this.animation = el.animate({ height: [`${from}px`, `${to}px`] }, { duration: DURATION, easing: EASING });
    this.animation.onfinish = finish;
  }
}
