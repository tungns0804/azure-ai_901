import { Injectable, computed, effect, signal } from '@angular/core';
import { Attempt } from './models';
import { addDays, diffDays, todayIso } from './dates';
import { PLAN } from '../data/roadmap';

const KEY = 'ai901.progress.v1';

/** Default exam date: early January, after the 21-day plan and the New Year holiday. */
const DEFAULT_EXAM = '2027-01-05';

interface State {
  startDate: string;
  examDate: string;
  doneDays: number[];
  doneLessons: string[];
  attempts: Attempt[];
  wrong: string[];
}

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly state = signal<State>(this.load());

  readonly startDate = computed(() => this.state().startDate);
  readonly examDate = computed(() => this.state().examDate);
  readonly doneDays = computed(() => new Set(this.state().doneDays));
  readonly doneLessons = computed(() => new Set(this.state().doneLessons));
  readonly attempts = computed(() => this.state().attempts);
  readonly wrong = computed(() => this.state().wrong);

  readonly planEnd = computed(() => addDays(this.startDate(), PLAN.length - 1));
  readonly daysToExam = computed(() => diffDays(todayIso(), this.examDate()));
  /** 1-based plan day for today, or 0 before start / > PLAN.length after the end. */
  readonly todayDay = computed(() => diffDays(this.startDate(), todayIso()) + 1);
  readonly planPercent = computed(() => Math.round((this.doneDays().size / PLAN.length) * 100));
  /** How many past plan days are still not ticked. */
  readonly behindBy = computed(() => {
    const due = Math.min(Math.max(this.todayDay() - 1, 0), PLAN.length);
    let missing = 0;
    for (let d = 1; d <= due; d++) if (!this.doneDays().has(d)) missing++;
    return missing;
  });
  readonly bestMock = computed(() => {
    const mocks = this.attempts().filter((a) => a.mode === 'mock');
    if (!mocks.length) return null;
    return Math.max(...mocks.map((a) => Math.round((a.correct / a.total) * 1000)));
  });

  constructor() {
    effect(() => localStorage.setItem(KEY, JSON.stringify(this.state())));
  }

  setStartDate(iso: string): void {
    if (iso) this.patch({ startDate: iso });
  }

  setExamDate(iso: string): void {
    if (iso) this.patch({ examDate: iso });
  }

  dateOfDay(day: number): string {
    return addDays(this.startDate(), day - 1);
  }

  toggleDay(day: number): void {
    const s = new Set(this.state().doneDays);
    s.has(day) ? s.delete(day) : s.add(day);
    this.patch({ doneDays: [...s] });
  }

  toggleLesson(id: string): void {
    const s = new Set(this.state().doneLessons);
    s.has(id) ? s.delete(id) : s.add(id);
    this.patch({ doneLessons: [...s] });
  }

  recordAnswer(questionId: string, correct: boolean): void {
    const s = new Set(this.state().wrong);
    correct ? s.delete(questionId) : s.add(questionId);
    this.patch({ wrong: [...s] });
  }

  addAttempt(a: Attempt): void {
    this.patch({ attempts: [a, ...this.state().attempts].slice(0, 50) });
  }

  clearAttempts(): void {
    this.patch({ attempts: [] });
  }

  private patch(p: Partial<State>): void {
    this.state.update((s) => ({ ...s, ...p }));
  }

  private load(): State {
    const fresh: State = {
      startDate: todayIso(),
      examDate: DEFAULT_EXAM,
      doneDays: [],
      doneLessons: [],
      attempts: [],
      wrong: [],
    };
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? { ...fresh, ...JSON.parse(raw) } : fresh;
    } catch {
      return fresh;
    }
  }
}
