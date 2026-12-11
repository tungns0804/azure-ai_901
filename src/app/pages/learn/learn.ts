import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { ProgressService } from '../../core/progress.service';
import { LESSONS, questionsFor } from '../../data/content';
import { UiKey } from '../../data/ui-text';
import { Icon } from '../../shared/icon';
import { Illo } from '../../shared/illo';

@Component({
  selector: 'app-learn',
  imports: [RouterLink, Icon, Illo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-head">
        <div class="text">
          <div class="eyebrow"><app-icon name="book" [size]="16" /> {{ i18n.t('nav.learn') }}</div>
          <h1>{{ i18n.t('learn.title') }}</h1>
          <p class="sub">{{ i18n.t('learn.sub') }}</p>
        </div>
        <app-illo name="genai" />
      </header>

      @for (d of domains; track d.n) {
        <section class="section">
          <div class="row dhead">
            <span class="chip primary">{{ i18n.t('common.domain') }} {{ d.n }} · {{ d.weight }}</span>
            <h2>{{ i18n.t(d.key) }}</h2>
          </div>
          <div class="grid c3 stagger">
            @for (x of d.lessons; track x.id) {
              @let done = p.doneLessons().has(x.id);
              <a class="card hover lesson-card" [routerLink]="['/learn', x.id]" [class.done]="done">
                <div class="thumb"><app-illo [name]="x.illo" /></div>
                <div class="row meta">
                  <span class="num">{{ x.order }}</span>
                  <span class="chip"><app-icon name="clock" [size]="13" /> {{ x.minutes }} {{ i18n.t('common.minutes') }}</span>
                  <span class="chip"><app-icon name="target" [size]="13" /> {{ count(x.id) }}</span>
                  @if (done) { <span class="chip success"><app-icon name="check" [size]="13" /> {{ i18n.t('lesson.learned') }}</span> }
                </div>
                <h3>{{ i18n.p(x.title) }}</h3>
                <p class="muted small">{{ i18n.p(x.subtitle) }}</p>
              </a>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: `
    .dhead { margin-bottom: 14px; h2 { margin: 0; } }
    .lesson-card { display: flex; flex-direction: column; color: inherit; padding: 16px; }
    .lesson-card h3 { margin: 10px 0 4px; }
    .lesson-card p { margin: 0; color: var(--text-2); }
    .lesson-card .thumb { transition: transform 0.35s cubic-bezier(0.3, 1.4, 0.5, 1); }
    .lesson-card:hover .thumb { transform: scale(1.04) rotate(-1deg); }
    .lesson-card:hover .num { animation: wiggle 0.5s ease; }
    .lesson-card.done { border-color: color-mix(in srgb, var(--success) 50%, var(--border)); }
    .thumb { border-radius: 12px; background: var(--surface-2); padding: 6px 18px; }
    .meta { margin-top: 12px; gap: 6px; }
    .num {
      width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center;
      background: linear-gradient(135deg, var(--primary), var(--primary-2)); color: var(--on-primary);
      font-weight: 800; font-size: 0.85rem;
    }
  `,
})
export class Learn {
  protected readonly i18n = inject(I18n);
  protected readonly p = inject(ProgressService);
  protected readonly domains = [
    { n: 1, key: 'domain1' as UiKey, weight: '40–45%', lessons: LESSONS.filter((x) => x.domain === 1) },
    { n: 2, key: 'domain2' as UiKey, weight: '55–60%', lessons: LESSONS.filter((x) => x.domain === 2) },
  ];
  protected count(id: string): number {
    return questionsFor(id).length;
  }
}
