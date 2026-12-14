import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { ProgressService } from '../../core/progress.service';
import { domainOf, LESSONS, QUESTIONS, questionsFor } from '../../data/content';
import { EXAM_BANK } from '../../data/exam-bank';
import { UiKey } from '../../data/ui-text';
import { Icon, IconName } from '../../shared/icon';
import { Illo } from '../../shared/illo';
import { ToastService } from '../../core/toast.service';

interface Mode {
  id: string;
  icon: IconName;
  title: UiKey;
  desc: UiKey;
  count: number | string;
  featured?: boolean;
}

@Component({
  selector: 'app-practice',
  imports: [RouterLink, Icon, Illo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './practice.html',
  styleUrl: './practice.scss',
})
export class Practice {
  protected readonly i18n = inject(I18n);
  protected readonly p = inject(ProgressService);
  protected readonly lessons = LESSONS;

  protected readonly modes = computed<Mode[]>(() => [
    { id: 'bank', icon: 'list', title: 'bank.title', desc: 'bank.card.d', count: EXAM_BANK.length, featured: true },
    { id: 'mock', icon: 'clock', title: 'prac.mock', desc: 'prac.mock.d', count: '40 · 45′', featured: true },
    { id: 'quick', icon: 'zap', title: 'prac.quick', desc: 'prac.quick.d', count: 10 },
    { id: 'd1', icon: 'bulb', title: 'prac.d1', desc: 'prac.d1.d', count: QUESTIONS.filter((x) => domainOf(x) === 1).length },
    { id: 'd2', icon: 'code', title: 'prac.d2', desc: 'prac.d2.d', count: QUESTIONS.filter((x) => domainOf(x) === 2).length },
    { id: 'wrong', icon: 'refresh', title: 'prac.wrong', desc: 'prac.wrong.d', count: this.p.wrong().length },
  ]);

  /** Last 12 attempts, oldest first, for the mini chart. */
  protected readonly chart = computed(() => this.p.attempts().slice(0, 12).reverse());

  private readonly toast = inject(ToastService);

  protected clear(): void {
    this.p.clearAttempts();
    this.toast.show(this.i18n.t('toast.cleared'), 'trash', 'info');
  }

  protected pct(a: { correct: number; total: number }): number {
    return Math.round((a.correct / a.total) * 100);
  }

  protected count(id: string): number {
    return questionsFor(id).length;
  }

  protected when(iso: string): string {
    return new Date(iso).toLocaleString(this.i18n.lang() === 'vi' ? 'vi-VN' : 'en-US', {
      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
    });
  }
}
