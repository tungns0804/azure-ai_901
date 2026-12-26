import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { I18n } from '../../core/i18n.service';
import { Icon } from '../../shared/icon';

const KEY = 'ai901.notes.v1';

function readAll(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

/** The learner's own summary of a lesson. Saved in this browser on every key press. */
@Component({
  selector: 'app-lesson-note',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card">
      <h2><app-icon name="list" /> {{ i18n.t('lesson.myNote') }}</h2>
      <textarea rows="5" [value]="text()" [attr.aria-label]="i18n.t('lesson.myNote')"
        [attr.placeholder]="i18n.t('lesson.myNoteHint')" (input)="save($any($event.target).value)"></textarea>
      <p class="muted small" [class.err]="failed()">{{ i18n.t(failed() ? 'lesson.myNoteFailed' : 'lesson.myNoteSaved') }}</p>
    </section>
  `,
  styles: `
    :host { display: block; }
    h2 { display: flex; align-items: center; gap: 8px; }
    textarea {
      display: block; width: 100%; box-sizing: border-box; resize: vertical; padding: 10px 12px; border-radius: 8px;
      border: 1px solid var(--border-strong); background: var(--surface); color: var(--text); font: inherit; line-height: 1.55;
      &::placeholder { color: var(--muted); }
      &:focus-visible { outline: 2px solid var(--primary); outline-offset: 1px; }
    }
    p { margin: 6px 0 0; }
    .err { color: var(--danger); }
  `,
})
export class LessonNote {
  readonly lesson = input.required<string>();
  protected readonly i18n = inject(I18n);
  protected readonly text = signal('');
  protected readonly failed = signal(false);

  constructor() {
    effect(() => this.text.set(readAll()[this.lesson()] ?? ''));
  }

  protected save(value: string): void {
    this.text.set(value);
    // Read again first: another tab may have saved a note for another lesson.
    const all = readAll();
    if (value.trim()) all[this.lesson()] = value;
    else delete all[this.lesson()];
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
      this.failed.set(false);
    } catch {
      this.failed.set(true);
    }
  }
}
