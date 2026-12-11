import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type SegKind = 'text' | 'lead' | 'arrow' | 'key' | 'quote' | 'code' | 'num';
interface Seg {
  k: SegKind;
  v: string;
}

/**
 * Renders a plain sentence with visual emphasis, without any HTML in the data:
 * - "Label: rest"      → the label is bold (the main idea of the line)
 * - "A → B"            → the arrow is accented and B is highlighted (the answer to remember)
 * - "quoted text"      → stands out from the sentence
 * - code_like() names  → monospace
 * - dates, %, numbers  → bold
 */
@Component({
  selector: 'app-rich',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'rich' },
  template: `@for (s of segs(); track $index) {@switch (s.k) {@case ('lead') {<strong class="r-lead">{{ s.v }}</strong>}@case ('arrow') {<span class="r-arrow">{{ s.v }}</span>}@case ('key') {<mark class="r-key">{{ s.v }}</mark>}@case ('quote') {<span class="r-quote">{{ s.v }}</span>}@case ('code') {<code class="r-code">{{ s.v }}</code>}@case ('num') {<b class="r-num">{{ s.v }}</b>}@default {<ng-container>{{ s.v }}</ng-container>}}}`,
})
export class Rich {
  readonly text = input.required<string>();
  /** Set false to skip the "Label:" emphasis (e.g. for questions). */
  readonly lead = input(true);

  protected readonly segs = computed(() => parse(this.text(), this.lead()));
}

const TOKEN =
  /("[^"]{1,80}")|(\b[a-zA-Z_][\w-]*(?:\.[a-zA-Z_][\w-]*)+(?:\(\))?|\b[a-z][a-z0-9]*_[a-z0-9_]+(?:\(\))?|\b[a-zA-Z_]\w*\(\))|(\b\d{1,2}\/\d{1,2}\/\d{4}\b|\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}\b|\b\d+(?:[.,]\d+)?\s?%|\b\d+(?:–\d+)?\s?(?:giờ|phút|ngày|hours?|minutes?|days?)\b)/g;

function tokens(text: string): Seg[] {
  const out: Seg[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ k: 'text', v: text.slice(last, i) });
    out.push({ k: m[1] ? 'quote' : m[2] ? 'code' : 'num', v: m[0] });
    last = i + m[0].length;
  }
  if (last < text.length) out.push({ k: 'text', v: text.slice(last) });
  return out;
}

export function parse(text: string, withLead = true): Seg[] {
  const segs: Seg[] = [];
  let rest = text;

  // "Label: explanation" — only when the label is short and is not itself a sentence.
  const colon = rest.indexOf(': ');
  if (withLead && colon > 0 && colon <= 48 && !rest.slice(0, colon).includes('. ') && !rest.slice(0, colon).includes('"')) {
    segs.push({ k: 'lead', v: rest.slice(0, colon + 1) + ' ' });
    rest = rest.slice(colon + 2);
  }

  // "Question → answer": highlight what follows the last arrow.
  const arrow = rest.lastIndexOf(' → ');
  if (arrow > 0 && rest.length - arrow < 90) {
    segs.push(...tokens(rest.slice(0, arrow)));
    segs.push({ k: 'arrow', v: ' → ' });
    segs.push({ k: 'key', v: rest.slice(arrow + 3) });
    return segs;
  }

  segs.push(...tokens(rest));
  return segs;
}
