import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18n } from '../../core/i18n.service';
import { ProgressService } from '../../core/progress.service';
import { diffDays, formatDate, fromIso } from '../../core/dates';
import { PlanDay } from '../../core/models';
import { PLAN, TOTAL_HOURS } from '../../data/roadmap';
import { UiKey } from '../../data/ui-text';
import { Icon } from '../../shared/icon';
import { Illo } from '../../shared/illo';
import { PlanTaskList } from './plan-task-list';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-roadmap',
  imports: [Icon, Illo, PlanTaskList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './roadmap.html',
  styleUrl: './roadmap.scss',
})
export class Roadmap {
  protected readonly i18n = inject(I18n);
  protected readonly p = inject(ProgressService);
  protected readonly totalHours = TOTAL_HOURS;

  protected readonly weeks: { key: UiKey; days: PlanDay[] }[] = [
    { key: 'road.week1', days: PLAN.slice(0, 7) },
    { key: 'road.week2', days: PLAN.slice(7, 14) },
    { key: 'road.week3', days: PLAN.slice(14) },
  ];

  protected readonly planEndLabel = computed(() => formatDate(this.p.planEnd(), this.i18n.lang()));
  protected readonly bufferDays = computed(() => diffDays(this.p.planEnd(), this.p.examDate()));
  protected readonly examInJanuary = computed(() => fromIso(this.p.examDate()).getMonth() === 0);

  protected dateLabel(day: number): string {
    return formatDate(this.p.dateOfDay(day), this.i18n.lang());
  }

  protected focusKey(d: PlanDay): UiKey {
    return `road.focus.${d.focus}` as UiKey;
  }

  protected value(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }

  private readonly toast = inject(ToastService);

  protected toggle(day: number): void {
    this.p.toggleDay(day);
    this.p.doneDays().has(day)
      ? this.toast.show(this.i18n.t('toast.dayDone', { n: day }), 'check')
      : this.toast.show(this.i18n.t('toast.dayUndo', { n: day }), 'refresh', 'info');
  }

  protected setStart(e: Event): void {
    this.p.setStartDate(this.value(e));
    this.toast.show(this.i18n.t('toast.saved'), 'calendar', 'info');
  }

  protected setExam(e: Event): void {
    this.p.setExamDate(this.value(e));
    this.toast.show(this.i18n.t('toast.saved'), 'calendar', 'info');
  }
}
