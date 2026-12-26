import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Rich } from '../../shared/rich';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { LessonBody, Term } from '../../core/models';
import { LESSONS } from '../../data/catalog';
import { PICK_TABLE } from '../../data/pick-table';
import { Icon } from '../../shared/icon';

type Tab = 'sheet' | 'cards' | 'pick';

interface Card extends Term {
  lesson: string;
}

@Component({
  selector: 'app-summary',
  imports: [Rich, RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './summary.html',
  styleUrl: './summary.scss',
})
export class Summary {
  protected readonly i18n = inject(I18n);
  /** Lesson content, loaded by the route. */
  readonly bodies = input.required<Record<string, LessonBody>>();
  protected readonly lessons = LESSONS;
  protected readonly pick = PICK_TABLE;

  protected readonly tab = signal<Tab>('sheet');
  protected readonly domain = signal<0 | 1 | 2>(0);
  protected readonly sheetLessons = computed(() =>
    this.domain() === 0 ? LESSONS : LESSONS.filter((x) => x.domain === this.domain()),
  );

  // ── Flashcards: every term from every lesson
  private readonly allCards = computed<Card[]>(() =>
    LESSONS.flatMap((x) => this.bodies()[x.id].sections.flatMap((s) => (s.terms ?? []).map((t) => ({ ...t, lesson: x.id })))),
  );
  protected readonly cardFilter = signal<string>('');
  protected readonly order = signal<number[]>([]);
  protected readonly cards = computed(() => {
    const f = this.cardFilter();
    const list = f ? this.allCards().filter((c) => c.lesson === f) : this.allCards();
    const ord = this.order();
    return ord.length === list.length ? ord.map((i) => list[i]) : list;
  });
  protected readonly idx = signal(0);
  protected readonly flipped = signal(false);
  protected readonly current = computed(() => this.cards()[this.idx()]);

  // ── Pick drill
  protected readonly revealed = signal<Set<number>>(new Set());

  protected setFilter(id: string): void {
    this.cardFilter.set(id);
    this.order.set([]);
    this.idx.set(0);
    this.flipped.set(false);
  }

  protected move(step: number): void {
    const n = this.cards().length;
    this.flipped.set(false);
    this.idx.set((this.idx() + step + n) % n);
  }

  protected shuffle(): void {
    const n = this.cards().length;
    const ord = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ord[i], ord[j]] = [ord[j], ord[i]];
    }
    this.order.set(ord);
    this.idx.set(0);
    this.flipped.set(false);
  }

  protected toggleReveal(i: number): void {
    const s = new Set(this.revealed());
    s.has(i) ? s.delete(i) : s.add(i);
    this.revealed.set(s);
  }

  protected revealAll(): void {
    const all = this.revealed().size === this.pick.length;
    this.revealed.set(all ? new Set() : new Set(this.pick.map((_, i) => i)));
  }

  protected lessonTitle(id: string): string {
    return this.i18n.p(LESSONS.find((x) => x.id === id)?.title);
  }

  protected value(e: Event): string {
    return (e.target as HTMLSelectElement).value;
  }
}
