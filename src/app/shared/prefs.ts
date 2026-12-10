import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18n } from '../core/i18n.service';
import { ThemeService } from '../core/theme.service';
import { Theme } from '../core/models';
import { Icon, IconName } from './icon';
import { UiKey } from '../data/ui-text';

@Component({
  selector: 'app-prefs',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'prefs', '[class.compact]': 'compact()' },
  template: `
    <div class="seg" role="radiogroup" [attr.aria-label]="i18n.t('lang.label')">
      <button type="button" role="radio" [attr.aria-checked]="i18n.lang() === 'vi'" [class.on]="i18n.lang() === 'vi'" (click)="i18n.set('vi')">VI</button>
      <button type="button" role="radio" [attr.aria-checked]="i18n.lang() === 'en'" [class.on]="i18n.lang() === 'en'" (click)="i18n.set('en')">EN</button>
    </div>
    <div class="seg" role="radiogroup" [attr.aria-label]="i18n.t('theme.label')">
      @for (t of themes; track t.id) {
        <button type="button" role="radio" [attr.aria-checked]="theme.theme() === t.id" [class.on]="theme.theme() === t.id"
          [attr.title]="i18n.t(t.label)" [attr.aria-label]="i18n.t(t.label)" (click)="theme.set(t.id)">
          <app-icon [name]="t.icon" [size]="16" />
          @if (!compact()) { <span class="seg-label">{{ i18n.t(t.label) }}</span> }
        </button>
      }
    </div>
  `,
})
export class Prefs {
  readonly compact = input(false);
  protected readonly i18n = inject(I18n);
  protected readonly theme = inject(ThemeService);
  protected readonly themes: { id: Theme; icon: IconName; label: UiKey }[] = [
    { id: 'light', icon: 'sun', label: 'theme.light' },
    { id: 'dark', icon: 'moon', label: 'theme.dark' },
    { id: 'night', icon: 'flame', label: 'theme.night' },
  ];
}
