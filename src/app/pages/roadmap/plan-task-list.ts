import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { PlanTask } from '../../core/models';
import { Icon } from '../../shared/icon';

/** Plan tasks, one per line, with a shortcut to the lesson or quiz. */
@Component({
  selector: 'app-plan-task-list',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="tasks">
      @for (t of tasks(); track $index) {
        <li>
          <span class="txt">{{ i18n.p(t.text) }}</span>
          @if (t.quiz) {
            <a class="btn sm" [routerLink]="['/practice', t.quiz]" [queryParams]="t.quiz === 'lesson' ? { lesson: t.lesson } : null">
              <app-icon name="target" [size]="14" /> {{ i18n.t('road.openQuiz') }}
            </a>
          } @else if (t.lesson) {
            <a class="btn sm" [routerLink]="['/learn', t.lesson]">
              <app-icon name="book" [size]="14" /> {{ i18n.t('road.openLesson') }}
            </a>
          }
        </li>
      }
    </ul>
  `,
  styles: `
    .tasks { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
    li {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 12px 10px 14px; border-radius: 12px; background: var(--surface-2);
    }
    .txt { flex: 1; }
    .txt::before { content: '→'; color: var(--primary); font-weight: 800; margin-right: 8px; }
    @media (max-width: 520px) { li { flex-direction: column; align-items: flex-start; } }
  `,
})
export class PlanTaskList {
  readonly tasks = input.required<PlanTask[]>();
  protected readonly i18n = inject(I18n);
}
