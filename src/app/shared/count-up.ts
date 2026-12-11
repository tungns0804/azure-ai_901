import { Directive, ElementRef, effect, inject, input } from '@angular/core';

/** Animates a number from its previous value to the new one, so stats feel alive. */
@Directive({ selector: '[appCountUp]' })
export class CountUp {
  readonly appCountUp = input.required<number | null>();
  readonly suffix = input('');
  readonly fallback = input('—');

  private readonly el = inject(ElementRef<HTMLElement>);
  private current = 0;
  private frame = 0;

  constructor() {
    effect(() => {
      const target = this.appCountUp();
      const suffix = this.suffix();
      cancelAnimationFrame(this.frame);
      if (target === null || target === undefined) {
        this.el.nativeElement.textContent = this.fallback();
        return;
      }
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const from = this.current;
      const start = performance.now();
      const ms = reduce ? 0 : 900;
      const tick = (now: number) => {
        const t = ms ? Math.min((now - start) / ms, 1) : 1;
        const eased = 1 - Math.pow(1 - t, 3);
        const v = Math.round(from + (target - from) * eased);
        this.el.nativeElement.textContent = `${v}${suffix}`;
        if (t < 1) this.frame = requestAnimationFrame(tick);
        else this.current = target;
      };
      this.frame = requestAnimationFrame(tick);
    });
  }
}
