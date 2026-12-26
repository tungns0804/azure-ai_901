import { Rich } from '../../shared/rich';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { ProgressService } from '../../core/progress.service';
import { Question } from '../../core/models';
import { getLesson } from '../../data/catalog';
import { QUESTIONS, domainOf, questionsFor } from '../../data/questions';
import { UiKey } from '../../data/ui-text';
import { Icon } from '../../shared/icon';
import { Illo } from '../../shared/illo';
import { StudyLinks } from '../../shared/study-links';
import { Why, WhyItem } from '../../shared/why';
import type { QUIZ_WHY } from '../../data/quiz-why';
import { studyForQuestion } from '../../data/bank-study';
import { ToastService } from '../../core/toast.service';

const MOCK_D1 = 17;
const MOCK_D2 = 23;
const MOCK_SECONDS = 45 * 60;
const PASS = 0.7;

interface Item {
  q: Question;
  /** order[k] = original option index shown at position k. */
  order: number[];
  domain: 1 | 2;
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

@Component({
  selector: 'app-quiz',
  imports: [Rich, RouterLink, Icon, Illo, StudyLinks, Why],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
  host: { '(document:keydown)': 'onKey($event)' },
})
export class Quiz {
  /** Route param :mode — quick | lesson | d1 | d2 | mock | wrong */
  readonly mode = input<string>('quick');
  /** Query param ?lesson= for mode=lesson */
  readonly lesson = input<string>();

  protected readonly i18n = inject(I18n);
  protected readonly study = studyForQuestion;
  private readonly progress = inject(ProgressService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly items = signal<Item[]>([]);
  protected readonly answers = signal<number[][]>([]);
  protected readonly checked = signal<boolean[]>([]);
  protected readonly flagged = signal<Set<number>>(new Set());
  protected readonly idx = signal(0);
  protected readonly finished = signal(false);
  protected readonly confirming = signal(false);
  protected readonly timedOut = signal(false);
  protected readonly remaining = signal(MOCK_SECONDS);
  protected readonly onlyWrong = signal(false);
  /** Short "grading" state so the user sees the submit is being processed. */
  protected readonly grading = signal(false);
  private readonly toast = inject(ToastService);
  private startedAt = Date.now();
  private secondsUsed = 0;
  private timer?: ReturnType<typeof setInterval>;

  protected readonly isExam = computed(() => this.mode() === 'mock');
  protected readonly item = computed(() => this.items()[this.idx()]);
  protected readonly selected = computed(() => this.answers()[this.idx()] ?? []);
  protected readonly isChecked = computed(() => this.checked()[this.idx()] ?? false);
  protected readonly answeredCount = computed(() => this.answers().filter((a) => a?.length).length);
  protected readonly isLast = computed(() => this.idx() === this.items().length - 1);

  protected readonly title = computed(() => {
    if (this.mode() === 'lesson') return this.i18n.p(getLesson(this.lesson())?.title);
    const key: Record<string, UiKey> = {
      quick: 'prac.quick', d1: 'prac.d1', d2: 'prac.d2', mock: 'prac.mock', wrong: 'prac.wrong',
    };
    return this.i18n.t(key[this.mode()] ?? 'prac.quick');
  });

  protected readonly clock = computed(() => {
    const s = this.remaining();
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  });

  // ── Results
  protected readonly results = computed(() => {
    const items = this.items();
    const ans = this.answers();
    const ok = items.map((it, i) => sameSet(ans[i] ?? [], it.q.answer));
    const correct = ok.filter(Boolean).length;
    const byDomain = (d: 1 | 2): [number, number] => {
      const idx = items.map((it, i) => (it.domain === d ? i : -1)).filter((i) => i >= 0);
      return [idx.filter((i) => ok[i]).length, idx.length];
    };
    const ratio = items.length ? correct / items.length : 0;
    return { ok, correct, total: items.length, ratio, score: Math.round(ratio * 1000), pass: ratio >= PASS, d1: byDomain(1), d2: byDomain(2) };
  });

  protected readonly reviewList = computed(() =>
    this.items()
      .map((it, i) => ({ it, i, ok: this.results().ok[i] }))
      .filter((r) => !this.onlyWrong() || !r.ok),
  );

  constructor() {
    this.destroyRef.onDestroy(() => clearInterval(this.timer));
    // The router reuses this component when only :mode or ?lesson changes, so restart on input change.
    effect(() => {
      this.mode();
      this.lesson();
      untracked(() => this.restart());
    });
  }

  /** The explanations are a big file, so they arrive after the first question is on screen. */
  private readonly whyData = signal<typeof QUIZ_WHY | undefined>(undefined);
  private loadWhy(): void {
    if (this.whyData()) return;
    // On failure the short explanation is shown instead, and the next check tries again.
    import('../../data/quiz-why').then((m) => this.whyData.set(m.QUIZ_WHY)).catch(() => undefined);
  }

  private start(): void {
    this.loadWhy();
    this.items.set(this.build());
    this.answers.set(this.items().map(() => []));
    this.checked.set(this.items().map(() => false));
    this.startedAt = Date.now();
    if (this.isExam() && this.items().length) {
      this.timer = setInterval(() => {
        const next = this.remaining() - 1;
        this.remaining.set(Math.max(next, 0));
        if (next <= 0) {
          this.timedOut.set(true);
          this.finish();
        }
      }, 1000);
    }
  }

  private build(): Item[] {
    const wrap = (qs: Question[]): Item[] =>
      qs.map((q) => ({ q, order: shuffle(q.options.map((_, i) => i)), domain: domainOf(q) }));
    const d1 = QUESTIONS.filter((x) => domainOf(x) === 1);
    const d2 = QUESTIONS.filter((x) => domainOf(x) === 2);
    switch (this.mode()) {
      case 'mock':
        return wrap(shuffle([...shuffle(d1).slice(0, MOCK_D1), ...shuffle(d2).slice(0, MOCK_D2)]));
      case 'lesson':
        return wrap(shuffle(questionsFor(this.lesson() ?? '')));
      case 'd1':
        return wrap(shuffle(d1));
      case 'd2':
        return wrap(shuffle(d2));
      case 'wrong': {
        const ids = new Set(this.progress.wrong());
        return wrap(shuffle(QUESTIONS.filter((x) => ids.has(x.id))));
      }
      default:
        return wrap(shuffle(QUESTIONS).slice(0, 10));
    }
  }

  // ── Interaction
  protected choose(original: number): void {
    if (this.finished() || this.isChecked()) return;
    const it = this.item();
    const multi = it.q.answer.length > 1;
    const cur = this.selected();
    let next: number[];
    if (!multi) next = [original];
    else if (cur.includes(original)) next = cur.filter((x) => x !== original);
    else if (cur.length < it.q.answer.length) next = [...cur, original];
    else next = [...cur.slice(1), original];
    this.answers.update((a) => a.map((v, i) => (i === this.idx() ? next : v)));
  }

  protected check(): void {
    this.loadWhy();
    const it = this.item();
    const ok = sameSet(this.selected(), it.q.answer);
    this.progress.recordAnswer(it.q.id, ok);
    this.checked.update((c) => c.map((v, i) => (i === this.idx() ? true : v)));
  }

  protected go(i: number): void {
    if (i >= 0 && i < this.items().length) {
      this.idx.set(i);
      this.confirming.set(false);
    }
  }

  protected toggleFlag(): void {
    const s = new Set(this.flagged());
    s.has(this.idx()) ? s.delete(this.idx()) : s.add(this.idx());
    this.flagged.set(s);
  }

  protected finish(): void {
    if (this.finished() || this.grading()) return;
    clearInterval(this.timer);
    this.grading.set(true);
    setTimeout(() => {
      this.grading.set(false);
      this.complete();
      this.toast.show(this.i18n.t('toast.submitted'), 'trophy');
    }, 700);
  }

  private complete(): void {
    this.secondsUsed = Math.round((Date.now() - this.startedAt) / 1000);
    this.finished.set(true);
    const r = this.results();
    if (this.isExam()) {
      this.items().forEach((it, i) => this.progress.recordAnswer(it.q.id, r.ok[i]));
    } else {
      // Practice mode: questions answered without pressing "Check" still count.
      this.items().forEach((it, i) => {
        if (!this.checked()[i] && this.answers()[i]?.length) this.progress.recordAnswer(it.q.id, r.ok[i]);
      });
    }
    this.progress.addAttempt({
      at: new Date().toISOString(),
      mode: this.mode(),
      label: this.title(),
      total: r.total,
      correct: r.correct,
      d1: r.d1,
      d2: r.d2,
      seconds: this.secondsUsed,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected restart(): void {
    this.grading.set(false);
    this.finished.set(false);
    this.timedOut.set(false);
    this.confirming.set(false);
    this.onlyWrong.set(false);
    this.flagged.set(new Set());
    this.idx.set(0);
    this.remaining.set(MOCK_SECONDS);
    clearInterval(this.timer);
    this.start();
  }

  protected onKey(e: KeyboardEvent): void {
    if (this.finished() || !this.item() || (e.target as HTMLElement)?.tagName === 'INPUT') return;
    const n = Number(e.key);
    if (n >= 1 && n <= this.item().order.length) this.choose(this.item().order[n - 1]);
    else if (e.key === 'ArrowRight') this.go(this.idx() + 1);
    else if (e.key === 'ArrowLeft') this.go(this.idx() - 1);
  }

  // ── View helpers
  protected letter(k: number): string {
    return String.fromCharCode(65 + k);
  }

  protected optionState(original: number): string {
    const it = this.item();
    const reveal = this.finished() || (!this.isExam() && this.isChecked());
    const picked = this.selected().includes(original);
    if (!reveal) return picked ? 'picked' : '';
    if (it.q.answer.includes(original)) return 'right';
    return picked ? 'wrong' : '';
  }

  protected lastCorrect(): boolean {
    return sameSet(this.selected(), this.item().q.answer);
  }

  protected answerText(it: Item, idxs: number[]): string {
    if (!idxs?.length) return this.i18n.t('res.notAnswered');
    return idxs.map((o) => `${this.letter(it.order.indexOf(o))}. ${this.i18n.p(it.q.options[o])}`).join(' · ');
  }

  /** One explanation per option, in the order shown on screen, with the learner's pick marked. */
  protected why(it: Item, pick: number[] | undefined): WhyItem[] {
    const lines = this.whyData()?.[it.q.id];
    if (!lines) return [];
    const vi = this.i18n.lang() === 'vi' ? 1 : 0;
    return it.order.map((o, k) => ({
      key: `${this.letter(k)}.`,
      label: this.i18n.p(it.q.options[o]),
      ok: it.q.answer.includes(o),
      mine: !!pick?.includes(o),
      text: lines[o][vi],
    }));
  }

  protected time(): string {
    const s = this.secondsUsed;
    return `${Math.floor(s / 60)}′ ${String(s % 60).padStart(2, '0')}″`;
  }

  protected pct(d: [number, number]): number {
    return d[1] ? Math.round((d[0] / d[1]) * 100) : 0;
  }
}
