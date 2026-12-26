import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Rich } from '../../shared/rich';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { ProgressService } from '../../core/progress.service';
import { LESSONS, getLesson } from '../../data/catalog';
import { LessonBody } from '../../core/models';
import { LessonNote } from './lesson-note';
import { Icon } from '../../shared/icon';
import { Illo } from '../../shared/illo';
import { CodeBlock } from './code-block';
import { Diagram } from '../../shared/diagram';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-lesson',
  imports: [Rich, RouterLink, Icon, Illo, CodeBlock, Diagram, LessonNote],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lesson.html',
  styleUrl: './lesson.scss',
})
export class LessonPage {
  /** Route param :id (bound through withComponentInputBinding). */
  readonly id = input<string>();
  /** Lesson content, loaded by the route. */
  readonly body = input<LessonBody>();

  protected readonly i18n = inject(I18n);
  protected readonly p = inject(ProgressService);

  protected readonly lesson = computed(() => getLesson(this.id()));
  protected readonly index = computed(() => LESSONS.findIndex((x) => x.id === this.id()));
  protected readonly prev = computed(() => LESSONS[this.index() - 1]);
  protected readonly next = computed(() => LESSONS[this.index() + 1]);
  protected readonly qCount = computed(() => this.lesson()?.questions ?? 0);
  protected readonly done = computed(() => this.p.doneLessons().has(this.id() ?? ''));
  protected readonly total = LESSONS.length;
  protected readonly learnedCount = computed(() => LESSONS.filter((x) => this.p.doneLessons().has(x.id)).length);
  private readonly toast = inject(ToastService);

  protected jump(el: HTMLElement): void {
    el.scrollIntoView({ block: 'start' });
  }

  protected toggleDone(id: string): void {
    this.p.toggleLesson(id);
    this.p.doneLessons().has(id)
      ? this.toast.show(this.i18n.t('toast.lessonDone'), 'check')
      : this.toast.show(this.i18n.t('toast.lessonUndo'), 'refresh', 'info');
  }
}
