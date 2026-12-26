import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../core/i18n.service';
import { Study } from '../data/bank-study';
import { Icon } from './icon';

/**
 * "Study this": the lesson in the app and the official Microsoft Learn page.
 * Both open in a new tab, so the question being answered stays where it is.
 */
@Component({
  selector: 'app-study-links',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'study-links' },
  template: `
    @if (study(); as s) {
      <span class="sl-label">{{ i18n.t('study.label') }}</span>
      <a class="sl-link" [routerLink]="['/learn', s.lesson.id]" target="_blank" rel="noopener">
        <app-icon name="book" [size]="14" /> {{ i18n.t('study.lesson') }} {{ s.lesson.order }}: {{ i18n.p(s.lesson.title) }} ↗
      </a>
      @if (s.ref; as r) {
        <a class="sl-link" [href]="r.url" target="_blank" rel="noopener">
          <app-icon name="globe" [size]="14" /> Microsoft Learn: {{ r.title }} ↗
        </a>
      }
    }
  `,
  styles: `
    :host { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin-top: 10px; font-size: 0.86rem; }
    :host:empty { display: none; }
    .sl-label { font-weight: 600; color: var(--muted); }
    .sl-link {
      display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px;
      background: var(--primary-soft); color: var(--primary); font-weight: 500; text-decoration: none;
      transition: background 0.15s;
      &:hover { background: color-mix(in srgb, var(--primary) 22%, transparent); }
    }
  `,
})
export class StudyLinks {
  protected readonly i18n = inject(I18n);
  readonly study = input<Study | undefined>();
}
