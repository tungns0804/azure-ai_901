import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, effect, inject, input, signal } from '@angular/core';
import { I18n } from '../../core/i18n.service';
import { ArchComponent, Architecture, ZONES } from '../../data/architectures';
import { Icon } from '../../shared/icon';
import { Rich } from '../../shared/rich';

const STEP_MS = 4200;

/** Animated architecture: each step lights up the Azure components involved, with a caption. */
@Component({
  selector: 'app-arch-player',
  imports: [Icon, Rich],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="arch">
      <div class="zones">
        @for (z of mainZones; track z.id) {
          <section class="zone" [class]="'zone z-' + z.id">
            <h4>{{ i18n.p(z.label) }}</h4>
            @for (c of byZone()[z.id]; track c.id) {
              <div class="comp" [class.on]="active().has(c.id)" [class.ai]="c.ai">
                <span class="ci"><app-icon [name]="c.icon" [size]="20" /></span>
                <span class="ct">
                  <strong>{{ c.name }}</strong>
                  <small>{{ i18n.p(c.role) }}</small>
                </span>
                @if (c.ai) { <span class="ai-badge">AI</span> }
              </div>
            }
          </section>
        }
      </div>
      @if (byZone()['ops'].length) {
        <section class="zone ops">
          <h4>{{ i18n.p(opsZone.label) }}</h4>
          <div class="ops-row">
            @for (c of byZone()['ops']; track c.id) {
              <div class="comp" [class.on]="active().has(c.id)">
                <span class="ci"><app-icon [name]="c.icon" [size]="20" /></span>
                <span class="ct"><strong>{{ c.name }}</strong><small>{{ i18n.p(c.role) }}</small></span>
              </div>
            }
          </div>
        </section>
      }

      <div class="caption" aria-live="polite">
        <span class="cnum">{{ step() + 1 }}</span>
        <p><app-rich [text]="i18n.p(arch().flow[step()].text)" /></p>
      </div>

      <div class="controls">
        <button type="button" class="ctl" (click)="go(step() - 1)" [disabled]="step() === 0" [attr.aria-label]="i18n.t('common.prev')"><app-icon name="arrowLeft" [size]="16" /></button>
        <button type="button" class="ctl main" (click)="toggle()" [attr.aria-label]="playing() ? 'Pause' : 'Play'">
          @if (playing()) {
            <svg viewBox="0 0 24 24" width="16" height="16"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
          } @else { <app-icon name="play" [size]="16" /> }
        </button>
        <button type="button" class="ctl" (click)="go(step() + 1)" [disabled]="step() === last()" [attr.aria-label]="i18n.t('common.next')"><app-icon name="arrowRight" [size]="16" /></button>
        <div class="dots">
          @for (s of arch().flow; track $index; let i = $index) {
            <button type="button" class="dot" [class.on]="i === step()" [class.past]="i < step()" (click)="go(i)" [attr.aria-label]="'Step ' + (i + 1)">
              @if (i === step()) {
                @for (k of tick(); track k) { <i [class.run]="running()" [style.animation-duration.ms]="stepMs"></i> }
              }
            </button>
          }
        </div>
      </div>
    </div>
  `,
  styleUrl: './arch-player.scss',
})
export class ArchPlayer {
  readonly arch = input.required<Architecture>();
  protected readonly i18n = inject(I18n);
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly mainZones = ZONES.filter((z) => z.id !== 'ops');
  protected readonly opsZone = ZONES.find((z) => z.id === 'ops')!;
  protected readonly stepMs = STEP_MS;

  protected readonly step = signal(0);
  protected readonly playing = signal(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  private readonly visible = signal(false);
  protected readonly running = computed(() => this.playing() && this.visible());
  protected readonly last = computed(() => this.arch().flow.length - 1);
  protected readonly tick = computed(() => [this.step()]);
  protected readonly active = computed(() => new Set(this.arch().flow[this.step()]?.active ?? []));
  protected readonly byZone = computed(() => {
    const out: Record<string, ArchComponent[]> = { user: [], app: [], ai: [], data: [], ops: [] };
    for (const c of this.arch().components) out[c.zone].push(c);
    return out;
  });

  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    effect(() => {
      clearInterval(this.timer);
      if (this.running()) this.timer = setInterval(() => (this.step() >= this.last() ? this.playing.set(false) : this.step.update((n) => n + 1)), STEP_MS);
    });
    effect(() => {
      this.arch();
      this.step.set(0);
      this.playing.set(!matchMedia('(prefers-reduced-motion: reduce)').matches);
    });
    afterNextRender(() => {
      const io = new IntersectionObserver(([e]) => this.visible.set(e.isIntersecting), { threshold: 0.25 });
      io.observe(this.el.nativeElement);
      this.destroyRef.onDestroy(() => io.disconnect());
    });
    this.destroyRef.onDestroy(() => clearInterval(this.timer));
  }

  protected toggle(): void {
    if (!this.playing() && this.step() >= this.last()) this.step.set(0);
    this.playing.set(!this.playing());
  }

  protected go(i: number): void {
    this.step.set(Math.max(0, Math.min(i, this.last())));
    if (this.playing()) {
      this.playing.set(false);
      queueMicrotask(() => this.playing.set(true));
    }
  }
}
