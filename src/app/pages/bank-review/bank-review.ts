import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { REVIEW_DOUBTS, REVIEW_TOPICS, ReviewTopic } from '../../data/bank-review';
import { studyFor } from '../../data/bank-study';
import { BankQuestion, EXAM_BANK } from '../../data/exam-bank';
import { Icon } from '../../shared/icon';
import { Rich } from '../../shared/rich';
import { StudyLinks } from '../../shared/study-links';

/** Fast theory review of the key questions, grouped by topic, before the practice run. */
@Component({
  selector: 'app-bank-review',
  imports: [NgTemplateOutlet, RouterLink, Icon, Rich, StudyLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bank-review.html',
  styleUrl: './bank-review.scss',
})
export class BankReview {
  protected readonly i18n = inject(I18n);
  protected readonly topics = REVIEW_TOPICS;
  protected readonly doubts = REVIEW_DOUBTS;
  protected readonly total = EXAM_BANK.length;
  protected readonly study = studyFor;

  protected readonly filter = signal<string>('');
  protected readonly shown = computed<ReviewTopic[]>(() =>
    this.filter() ? this.topics.filter((t) => t.id === this.filter()) : this.topics,
  );

  /** The question opened under one point: "<point key>#<question number>". */
  protected readonly open = signal<string | null>(null);

  /** The row whose question numbers are listed. */
  protected readonly listed = signal<string | null>(null);

  protected toggleList(key: string): void {
    this.listed.set(this.listed() === key ? null : key);
    this.open.set(null);
  }

  protected toggle(key: string, n: number): void {
    const id = `${key}#${n}`;
    this.open.set(this.open() === id ? null : id);
  }

  protected isOpen(key: string, n: number): boolean {
    return this.open() === `${key}#${n}`;
  }

  /** The question number open under this point, if any. */
  protected openIn(key: string): number | null {
    const o = this.open();
    return o?.startsWith(key + '#') ? Number(o.slice(key.length + 1)) : null;
  }

  protected question(n: number): BankQuestion | undefined {
    return EXAM_BANK.find((q) => q.n === n);
  }

  /** The correct answer as lines of text. */
  protected answerLines(q: BankQuestion): string[] {
    if (q.kind === 'grid') return (q.rows ?? []).map((r, i) => `${r} → ${q.options[q.answer[i]]}`);
    return q.answer.map((i) => q.options[i]);
  }
}
