import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { ProgressService } from '../../core/progress.service';
import { formatDate } from '../../core/dates';
import { LESSONS, QUESTION_TOTAL } from '../../data/catalog';
import { PLAN } from '../../data/roadmap';
import { UiKey } from '../../data/ui-text';
import { Icon } from '../../shared/icon';
import { PlanTaskList } from '../roadmap/plan-task-list';
import { CountUp } from '../../shared/count-up';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, PlanTaskList, CountUp],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly i18n = inject(I18n);
  protected readonly p = inject(ProgressService);

  protected readonly lessonsTotal = LESSONS.length;
  protected readonly questionCount = QUESTION_TOTAL;
  protected readonly planLength = PLAN.length;

  protected readonly today = computed(() => PLAN.find((d) => d.day === this.p.todayDay()));
  protected readonly examDateLabel = computed(() => formatDate(this.p.examDate(), this.i18n.lang()));
  protected readonly lessonsDone = computed(() => LESSONS.filter((x) => this.p.doneLessons().has(x.id)).length);

  protected readonly facts: UiKey[] = [
    'fact.passing', 'fact.domains', 'fact.weight', 'fact.duration', 'fact.lang', 'fact.check', 'fact.practice', 'fact.replace', 'fact.renew',
  ];

  protected readonly domains = [
    { n: 1, key: 'domain1' as UiKey, weight: '40–45%', pct: 43, lessons: LESSONS.filter((x) => x.domain === 1).length },
    { n: 2, key: 'domain2' as UiKey, weight: '55–60%', pct: 58, lessons: LESSONS.filter((x) => x.domain === 2).length },
  ];
}
