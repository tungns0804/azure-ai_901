import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { ProgressService } from '../../core/progress.service';
import { ToastService } from '../../core/toast.service';
import { studyFor } from '../../data/bank-study';
import type { BANK_WHY } from '../../data/bank-why';
import { BankQuestion, EXAM_BANK } from '../../data/exam-bank';
import { Icon } from '../../shared/icon';
import { Rich } from '../../shared/rich';
import { StudyLinks } from '../../shared/study-links';
import { Why, WhyItem } from '../../shared/why';

const KEY = 'ai901.bank.v1';
const PASS = 0.7;

/** One run through the bank. Saved after every answer so a long run can be resumed. */
interface Session {
  /** Bank indexes in the order they are asked. */
  order: number[];
  /** choice: picked option indexes. grid: picked option per row (-1 = not yet). */
  picks: number[][];
  checked: boolean[];
  idx: number;
  startedAt: number;
  finishedAt?: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

export function isCorrect(q: BankQuestion, pick: number[] | undefined): boolean {
  if (!pick?.length) return false;
  return q.kind === 'grid' ? q.answer.every((a, r) => pick[r] === a) : sameSet(pick, q.answer);
}

function emptyPick(q: BankQuestion): number[] {
  return q.kind === 'grid' ? (q.rows ?? []).map(() => -1) : [];
}

@Component({
  selector: 'app-bank',
  imports: [NgTemplateOutlet, RouterLink, Icon, Rich, StudyLinks, Why],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bank.html',
  styleUrl: './bank.scss',
  host: { '(document:keydown)': 'onKey($event)' },
})
export class Bank {
  protected readonly i18n = inject(I18n);
  private readonly progress = inject(ProgressService);
  private readonly toast = inject(ToastService);

  protected readonly total = EXAM_BANK.length;
  protected readonly study = studyFor;
  protected readonly session = signal<Session | null>(this.load());
  /** false = intro screen. The saved session stays available to resume. */
  protected readonly running = signal(false);
  protected readonly onlyWrong = signal(false);
  /** Asking the learner to confirm that the saved run may be deleted. */
  protected readonly confirmingReset = signal(false);

  protected readonly idx = computed(() => this.session()?.idx ?? 0);
  protected readonly q = computed(() => {
    const s = this.session();
    return s ? EXAM_BANK[s.order[s.idx]] : undefined;
  });
  protected readonly pick = computed(() => this.session()?.picks[this.idx()] ?? []);
  protected readonly isChecked = computed(() => this.session()?.checked[this.idx()] ?? false);
  protected readonly finished = computed(() => !!this.session()?.finishedAt);
  protected readonly isLast = computed(() => this.idx() === (this.session()?.order.length ?? 0) - 1);

  /** Answered so far and how many were right. */
  protected readonly tally = computed(() => {
    const s = this.session();
    if (!s) return { done: 0, right: 0 };
    let done = 0;
    let right = 0;
    s.order.forEach((bi, i) => {
      if (!s.checked[i]) return;
      done++;
      if (isCorrect(EXAM_BANK[bi], s.picks[i])) right++;
    });
    return { done, right };
  });

  protected readonly ready = computed(() => {
    const q = this.q();
    const p = this.pick();
    if (!q) return false;
    return q.kind === 'grid' ? p.length > 0 && p.every((x) => x >= 0) : p.length === q.answer.length;
  });

  protected readonly lastOk = computed(() => {
    const q = this.q();
    return !!q && isCorrect(q, this.pick());
  });

  protected readonly results = computed(() => {
    const s = this.session();
    if (!s) return { correct: 0, total: 0, ratio: 0, score: 0, pass: false, seconds: 0 };
    const correct = this.tally().right;
    const total = s.order.length;
    const ratio = total ? correct / total : 0;
    const seconds = Math.round(((s.finishedAt ?? Date.now()) - s.startedAt) / 1000);
    return { correct, total, ratio, score: Math.round(ratio * 1000), pass: ratio >= PASS, seconds };
  });

  protected readonly review = computed(() => {
    const s = this.session();
    if (!s) return [];
    return s.order
      .map((bi, i) => ({ q: EXAM_BANK[bi], pick: s.picks[i], ok: isCorrect(EXAM_BANK[bi], s.picks[i]) }))
      .filter((r) => !this.onlyWrong() || !r.ok);
  });

  /** The explanations are a big file, so they load only once a run is open. */
  private readonly whyData = signal<typeof BANK_WHY | undefined>(undefined);
  private loadWhy(): void {
    if (this.whyData()) return;
    // On failure the short explanation is shown instead, and the next check tries again.
    import('../../data/bank-why').then((m) => this.whyData.set(m.BANK_WHY)).catch(() => undefined);
  }

  constructor() {
    effect(() => {
      if (this.running()) this.loadWhy();
    });
    effect(() => {
      const s = this.session();
      if (s) localStorage.setItem(KEY, JSON.stringify(s));
      else localStorage.removeItem(KEY);
    });
    // A finished run opens straight on its results.
    if (this.finished()) this.running.set(true);
  }

  // ── Flow
  protected start(random: boolean): void {
    const order = EXAM_BANK.map((_, i) => i);
    const ordered = random ? shuffle(order) : order;
    this.session.set({
      order: ordered,
      picks: ordered.map((bi) => emptyPick(EXAM_BANK[bi])),
      checked: ordered.map(() => false),
      idx: 0,
      startedAt: Date.now(),
    });
    this.onlyWrong.set(false);
    this.running.set(true);
    this.top();
  }

  protected resume(): void {
    this.confirmingReset.set(false);
    this.running.set(true);
  }

  protected pause(): void {
    this.confirmingReset.set(false);
    this.running.set(false);
    this.top();
  }

  /** Nothing graded yet means nothing to lose, so no confirmation is needed. */
  protected askReset(): void {
    if (this.tally().done) this.confirmingReset.set(true);
    else this.confirmReset();
  }

  /** While answering, go straight to a new question 1 in the same mode. On the intro, back to the start options. */
  protected confirmReset(): void {
    if (!this.running()) {
      this.reset();
      return;
    }
    const shuffled = this.session()?.order.some((bi, i) => bi !== i) ?? false;
    this.confirmingReset.set(false);
    this.start(shuffled);
    this.toast.show(this.i18n.t('bank.restarted'), 'refresh', 'info');
  }

  protected reset(): void {
    this.session.set(null);
    this.running.set(false);
    this.confirmingReset.set(false);
    this.toast.show(this.i18n.t('bank.resetDone'), 'refresh', 'info');
  }

  protected choose(option: number, row = 0): void {
    const q = this.q();
    if (!q || this.isChecked() || this.finished()) return;
    const cur = this.pick();
    let next: number[];
    if (q.kind === 'grid') {
      next = cur.map((v, r) => (r === row ? option : v));
    } else if (q.answer.length === 1) {
      next = [option];
    } else if (cur.includes(option)) {
      next = cur.filter((x) => x !== option);
    } else if (cur.length < q.answer.length) {
      next = [...cur, option];
    } else {
      next = [...cur.slice(1), option];
    }
    this.patch((s) => ({ ...s, picks: s.picks.map((p, i) => (i === s.idx ? next : p)) }));
    // A single-answer question is graded as soon as it is picked.
    if (q.kind === 'choice' && q.answer.length === 1) this.check();
  }

  protected check(): void {
    if (!this.ready() || this.isChecked()) return;
    this.loadWhy();
    this.patch((s) => ({ ...s, checked: s.checked.map((c, i) => (i === s.idx ? true : c)) }));
  }

  protected next(): void {
    if (!this.isChecked()) return;
    if (this.isLast()) {
      this.finish();
      return;
    }
    this.patch((s) => ({ ...s, idx: s.idx + 1 }));
    this.top();
  }

  private finish(): void {
    this.patch((s) => ({ ...s, finishedAt: Date.now() }));
    const r = this.results();
    this.progress.addAttempt({
      at: new Date().toISOString(),
      mode: 'bank',
      label: this.i18n.t('bank.title'),
      total: r.total,
      correct: r.correct,
      d1: [0, 0],
      d2: [0, 0],
      seconds: r.seconds,
    });
    this.toast.show(this.i18n.t('toast.submitted'), 'trophy');
    this.top();
  }

  protected onKey(e: KeyboardEvent): void {
    const q = this.q();
    if (!this.running() || this.finished() || !q || (e.target as HTMLElement)?.tagName === 'INPUT') return;
    // Do not answer or skip a question while the learner is deciding whether to start over.
    if (this.confirmingReset()) {
      if (e.key === 'Escape') this.confirmingReset.set(false);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      this.isChecked() ? this.next() : this.check();
      return;
    }
    const n = Number(e.key);
    if (q.kind === 'choice' && n >= 1 && n <= q.options.length) this.choose(n - 1);
  }

  // ── View helpers
  protected letter(k: number): string {
    return String.fromCharCode(65 + k);
  }

  /** State class of a choice option. */
  protected optState(o: number): string {
    const q = this.q()!;
    const picked = this.pick().includes(o);
    if (!this.isChecked()) return picked ? 'picked' : '';
    if (q.answer.includes(o)) return 'right';
    return picked ? 'wrong' : '';
  }

  /** State class of an option inside a grid row. */
  protected cellState(row: number, o: number): string {
    const q = this.q()!;
    const picked = this.pick()[row] === o;
    if (!this.isChecked()) return picked ? 'picked' : '';
    if (q.answer[row] === o) return 'right';
    return picked ? 'wrong' : '';
  }

  protected answerText(q: BankQuestion, pick: number[] | undefined): string {
    if (q.kind === 'grid') {
      return (q.rows ?? []).map((_, r) => `${r + 1}. ${(pick?.[r] ?? -1) >= 0 ? q.options[pick![r]] : '—'}`).join(' · ');
    }
    if (!pick?.length) return this.i18n.t('res.notAnswered');
    return [...pick].sort().map((o) => `${this.letter(o)}. ${q.options[o]}`).join(' · ');
  }

  /** One explanation per option (choice) or per row (grid), with the learner's pick marked. */
  protected why(q: BankQuestion, pick: number[] | undefined): WhyItem[] {
    const lines = this.whyData()?.[q.n];
    if (!lines) return [];
    const vi = this.i18n.lang() === 'vi' ? 1 : 0;
    if (q.kind === 'grid') {
      return (q.rows ?? []).map((row, r) => {
        const p = pick?.[r] ?? -1;
        const ok = p === q.answer[r];
        // The answer is shown as a tag, so drop the "Yes." / "[1] → x:" that opens the line.
        const text = lines[r][vi].replace(/^(Yes|No|Có|Không)\. /, '').replace(/^(\[\d\] )?→ [^:]+: /, '');
        return {
          key: `${r + 1}.`,
          label: row,
          ok,
          answer: q.options[q.answer[r]],
          picked: ok ? undefined : p >= 0 ? q.options[p] : this.i18n.t('res.notAnswered'),
          text: text.charAt(0).toUpperCase() + text.slice(1),
        };
      });
    }
    return q.options.map((o, k) => ({
      key: `${this.letter(k)}.`,
      label: o,
      ok: q.answer.includes(k),
      mine: !!pick?.includes(k),
      text: lines[k][vi],
    }));
  }

  protected time(sec: number): string {
    return `${Math.floor(sec / 60)}′ ${String(sec % 60).padStart(2, '0')}″`;
  }

  private patch(fn: (s: Session) => Session): void {
    this.session.update((s) => (s ? fn(s) : s));
  }

  private top(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private load(): Session | null {
    try {
      const raw = localStorage.getItem(KEY);
      const s = raw ? (JSON.parse(raw) as Session) : null;
      // Drop a saved run if the bank changed size since it was saved.
      return s && s.order.length === EXAM_BANK.length && s.order.every((i) => EXAM_BANK[i]) ? s : null;
    } catch {
      return null;
    }
  }
}
