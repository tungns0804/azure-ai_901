import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { I18n } from '../../core/i18n.service';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-code-block',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="code">
      <div class="code-head">
        <span>{{ lang() }}</span>
        <button type="button" (click)="copy()">
          <app-icon [name]="copied() ? 'check' : 'copy'" [size]="13" />
          {{ copied() ? i18n.t('lesson.copied') : i18n.t('lesson.copy') }}
        </button>
      </div>
      <pre><code>{{ src() }}</code></pre>
    </div>
  `,
})
export class CodeBlock {
  readonly src = input.required<string>();
  readonly lang = input('code');
  protected readonly i18n = inject(I18n);
  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.src());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    } catch {
      /* clipboard not available */
    }
  }
}
