import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18n } from '../core/i18n.service';
import { Icon } from './icon';
import { Rich } from './rich';

/** One line of the per-answer explanation. */
export interface WhyItem {
  /** Option letter ("A") or row number ("1"). */
  key: string;
  /** The option or row text. */
  label: string;
  /** Choice: this option is a correct answer. Grid: the learner got this row right. */
  ok: boolean;
  /** Choice: the learner picked this option. */
  mine?: boolean;
  /** Grid: the correct option for this row. */
  answer?: string;
  /** Grid: what the learner picked when it was wrong. */
  picked?: string;
  text: string;
}

/** Explains every answer on its own line: what it is and why it is right or wrong. */
@Component({
  selector: 'app-why',
  imports: [Icon, Rich],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="w-title">{{ i18n.t('why.title') }}</p>
    <ul class="why">
      @for (it of items(); track $index) {
        <li [class.ok]="it.ok" [class.mine]="it.mine">
          <span class="w-mark"><app-icon [name]="it.ok ? 'check' : 'x'" [size]="14" /></span>
          <div class="w-body">
            <div class="w-head">
              <span class="w-key">{{ it.key }}</span>
              <span class="w-label">{{ it.label }}</span>
              @if (grid()) {
                <span class="w-tag">{{ i18n.t('res.rightAnswer') }}: {{ it.answer }}</span>
                @if (it.picked) { <span class="w-tag bad">{{ i18n.t('res.yourAnswer') }}: {{ it.picked }}</span> }
              } @else {
                <span class="w-tag" [class.bad]="!it.ok">{{ i18n.t(it.ok ? 'why.right' : 'why.wrong') }}</span>
                @if (it.mine) { <span class="w-tag you">{{ i18n.t('res.yourAnswer') }}</span> }
              }
            </div>
            <app-rich class="w-text" [text]="it.text" [lead]="false" />
          </div>
        </li>
      }
    </ul>
  `,
  styles: `
    :host { display: block; margin-top: 4px; }
    .w-title { margin: 0 0 8px; font-weight: 700; color: var(--text); }
    .why { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
    li {
      display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; border-radius: 10px;
      background: color-mix(in srgb, var(--surface) 70%, transparent); border: 1px solid var(--border);
      &.ok { border-color: color-mix(in srgb, var(--success) 45%, var(--border)); }
      &.mine:not(.ok) { border-color: color-mix(in srgb, var(--danger) 55%, var(--border)); }
    }
    .w-mark {
      flex: none; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; margin-top: 1px;
      background: var(--danger-soft); color: var(--danger);
    }
    li.ok .w-mark { background: var(--success-soft); color: var(--success); }
    .w-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
    .w-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; }
    .w-key { font-family: var(--mono); font-weight: 700; color: var(--muted); }
    .w-label { font-weight: 700; color: var(--text); }
    .w-tag {
      font-size: 0.75rem; font-weight: 700; padding: 1px 8px; border-radius: 999px;
      background: var(--success-soft); color: var(--success);
      &.bad { background: var(--danger-soft); color: var(--danger); }
      &.you { background: var(--primary-soft); color: var(--primary); }
    }
    .w-text { color: var(--text-2); font-size: 0.93rem; line-height: 1.55; }
  `,
})
export class Why {
  protected readonly i18n = inject(I18n);
  readonly items = input.required<WhyItem[]>();
  /** Grid rows: the mark shows whether the learner got the row right. */
  readonly grid = input(false);
}
