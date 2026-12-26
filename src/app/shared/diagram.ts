import { Rich } from './rich';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { I18n } from '../core/i18n.service';
import { DiagramName } from '../core/models';
import { DIAGRAMS } from '../data/diagrams';
import { Icon } from './icon';

const STEP_MS = 3600;
let uidSeq = 0;

/**
 * A short, self-playing animated explainer: it advances one step at a time like a video,
 * with a caption per step. Plays only while visible; starts paused for reduced motion.
 */
@Component({
  selector: 'app-diagram',
  imports: [Rich, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './diagram.html',
  styleUrl: './diagram.scss',
  host: { class: 'diagram' },
})
export class Diagram {
  readonly name = input.required<DiagramName>();

  protected readonly i18n = inject(I18n);
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly def = computed(() => DIAGRAMS[this.name()]);
  protected readonly step = signal(0);
  protected readonly playing = signal(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  private readonly visible = signal(false);
  protected readonly running = computed(() => this.playing() && this.visible());
  protected readonly last = computed(() => this.def().steps.length - 1);
  /** Key that changes every step, used to restart the progress-bar animation. */
  protected readonly tick = computed(() => [this.step()]);
  protected readonly stepMs = STEP_MS;

  private timer?: ReturnType<typeof setInterval>;
  /** Unique id so SVG markers do not clash when several diagrams share a page. */
  protected readonly uid = `dg${++uidSeq}`;
  protected readonly arrow = `url(#${this.uid}-arrow)`;

  /** Inline bilingual text for labels inside the custom SVGs. */
  protected t(en: string, vi: string): string {
    return this.i18n.lang() === 'vi' ? vi : en;
  }

  constructor() {
    effect(() => {
      clearInterval(this.timer);
      if (this.running()) {
        this.timer = setInterval(() => (this.step() >= this.last() ? this.playing.set(false) : this.step.update((n) => n + 1)), STEP_MS);
      }
    });
    effect(() => {
      this.name();
      this.step.set(0);
      this.playing.set(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    });
    afterNextRender(() => {
      const io = new IntersectionObserver(([e]) => this.visible.set(e.isIntersecting), { threshold: 0.35 });
      io.observe(this.el.nativeElement);
      this.destroyRef.onDestroy(() => io.disconnect());
    });
    this.destroyRef.onDestroy(() => clearInterval(this.timer));
  }

  protected go(i: number): void {
    this.step.set(Math.max(0, Math.min(i, this.last())));
    // Restart the interval so the chosen step gets its full time on screen.
    if (this.playing()) {
      this.playing.set(false);
      queueMicrotask(() => this.playing.set(true));
    }
  }

  protected toggle(): void {
    if (!this.playing() && this.step() >= this.last()) this.step.set(0);
    this.playing.set(!this.playing());
  }

  /** True when the given step has been reached. */
  protected at(n: number): boolean {
    return this.step() >= n;
  }

  // ── Data for the custom diagrams
  protected readonly tokens = ['The', 'sky', 'is', 'blue', '.'];
  protected readonly probs = [
    { w: 'blue', p: 0.62 },
    { w: 'clear', p: 0.21 },
    { w: 'grey', p: 0.11 },
    { w: 'falling', p: 0.06 },
  ];

  /** Probabilities after applying temperature for the current step. */
  protected readonly tempProbs = computed(() => {
    const t = this.step() === 1 ? 0.3 : this.step() >= 2 ? 1.6 : 1;
    const scaled = this.probs.map((x) => Math.pow(x.p, 1 / t));
    const sum = scaled.reduce((a, b) => a + b, 0);
    return this.probs.map((x, i) => ({ w: x.w, p: scaled[i] / sum }));
  });
  protected readonly tempLabel = computed(() => (this.step() === 1 ? '0.2' : this.step() >= 2 ? '1.5' : '1.0'));
  protected readonly samples = computed(() =>
    this.step() === 1
      ? ['blue', 'blue', 'blue']
      : this.step() >= 2
        ? ['grey', 'blue', 'falling']
        : [],
  );

  /** Random-looking but stable noise dots for the diffusion diagram. */
  protected readonly noise = Array.from({ length: 140 }, (_, i) => ({
    x: 20 + ((i * 37) % 200),
    y: 20 + ((i * 53) % 150),
    r: 2 + (i % 3),
    c: ['var(--primary)', 'var(--primary-2)', 'var(--accent)', 'var(--muted)'][i % 4],
  }));
  protected readonly noiseLevel = computed(() => [1, 0.65, 0.3, 0][this.step()] ?? 0);

  protected readonly messages = [
    { role: 'system', text: { en: 'You are a travel assistant.', vi: 'Bạn là trợ lý du lịch.' } },
    { role: 'user', text: { en: 'Best time to visit Sa Pa?', vi: 'Nên đi Sa Pa lúc nào?' } },
    { role: 'assistant', text: { en: 'September to November.', vi: 'Từ tháng 9 đến tháng 11.' } },
    { role: 'user', text: { en: 'And in winter?', vi: 'Còn mùa đông thì sao?' } },
    { role: 'assistant', text: { en: 'Cold, sometimes snow, 0–10 °C.', vi: 'Lạnh, đôi khi có tuyết, 0–10 °C.' } },
  ];
  /** How many messages are in the list at each step. */
  protected readonly msgCount = computed(() => [1, 2, 3, 4, 5][this.step()] ?? 5);
}
