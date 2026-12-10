import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IlloName } from '../core/models';

/**
 * Animated, theme-aware SVG illustrations.
 * Colours come from CSS variables so every theme recolours them.
 * Animations live in styles.scss (.il-*) and stop when the user prefers reduced motion.
 */
let seq = 0;

@Component({
  selector: 'app-illo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'illo', role: 'img', '[attr.aria-label]': 'name()' },
  template: `
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient [attr.id]="gid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="var(--primary)" />
          <stop offset="1" stop-color="var(--primary-2)" />
        </linearGradient>
      </defs>
      <circle class="il-blob" cx="120" cy="92" r="78" fill="var(--primary-soft)" />
      <circle class="il-twinkle" cx="34" cy="36" r="3" fill="var(--primary-2)" />
      <circle class="il-twinkle d2" cx="210" cy="40" r="2.5" fill="var(--primary)" />
      <circle class="il-twinkle d3" cx="204" cy="150" r="3" fill="var(--accent)" />

      @switch (name()) {
        @case ('hero') {
          <g class="il-float">
            <rect x="62" y="42" width="116" height="80" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            <rect x="62" y="42" width="116" height="16" rx="12" [attr.fill]="grad" />
            <circle cx="74" cy="50" r="2.5" fill="#fff" /><circle cx="82" cy="50" r="2.5" fill="#fff" />
            <circle cx="120" cy="90" r="20" [attr.fill]="grad" class="il-pulse" />
            <text x="120" y="95" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">AI</text>
            <g class="il-spin" style="transform-origin:120px 90px">
              <circle cx="120" cy="58" r="5" fill="var(--accent)" />
              <circle cx="152" cy="90" r="5" fill="var(--primary-2)" />
              <circle cx="88" cy="90" r="5" fill="var(--primary)" />
            </g>
          </g>
          <rect x="96" y="128" width="48" height="8" rx="4" fill="var(--border)" />
          <g class="il-float d2"><rect x="20" y="96" width="42" height="26" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            <path d="M29 110l6 6 12-12" stroke="var(--success)" stroke-width="3" fill="none" stroke-linecap="round" /></g>
          <g class="il-float d3"><rect x="178" y="66" width="44" height="26" rx="7" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            <text x="200" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="var(--primary)">901</text></g>
        }
        @case ('workloads') {
          @for (c of grid; track $index) {
            <g class="il-pop" [style.animation-delay]="$index * 0.25 + 's'">
              <rect [attr.x]="c.x" [attr.y]="c.y" width="46" height="46" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
              <circle [attr.cx]="c.x + 23" [attr.cy]="c.y + 23" r="12" [attr.fill]="c.color" opacity=".9" />
            </g>
          }
        }
        @case ('responsible') {
          <g class="il-float">
            <path d="M120 32l44 16v30c0 30-20 50-44 60-24-10-44-30-44-60V48z" [attr.fill]="grad" class="il-glow" />
            <path d="M102 86l12 12 24-26" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" class="il-draw" />
          </g>
          <g class="il-sway" style="transform-origin:120px 150px">
            <path d="M60 150h120" stroke="var(--text)" stroke-width="3" stroke-linecap="round" opacity=".5" />
            <circle cx="62" cy="150" r="8" fill="var(--accent)" /><circle cx="178" cy="150" r="8" fill="var(--primary-2)" />
          </g>
        }
        @case ('genai') {
          @for (t of [0, 1, 2]; track t) {
            <rect class="il-flow" [style.animation-delay]="t * 0.6 + 's'" x="20" [attr.y]="66 + t * 18" width="30" height="12" rx="4" fill="var(--primary)" opacity=".8" />
          }
          <g class="il-float">
            <rect x="88" y="52" width="64" height="76" rx="14" [attr.fill]="grad" />
            @for (n of nodes; track $index) {
              <circle [attr.cx]="n[0]" [attr.cy]="n[1]" r="4" fill="#fff" class="il-pulse" [style.animation-delay]="$index * 0.2 + 's'" />
            }
            <path d="M104 72l16 18 16-18M104 108l16-18 16 18" stroke="#fff" stroke-width="1.5" opacity=".6" fill="none" />
          </g>
          <g class="il-twinkle"><path d="M190 70l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="var(--accent)" /></g>
          <g class="il-twinkle d2"><path d="M200 108l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="var(--primary-2)" /></g>
        }
        @case ('model') {
          <g class="il-float">
            <rect x="60" y="40" width="120" height="100" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            @for (s of [0, 1, 2]; track s) {
              <rect x="76" [attr.y]="62 + s * 26" width="88" height="6" rx="3" fill="var(--border)" />
              <circle class="il-slide" [style.animation-delay]="s * 0.7 + 's'" [attr.cx]="96 + s * 20" [attr.cy]="65 + s * 26" r="8" [attr.fill]="grad" />
            }
          </g>
        }
        @case ('text') {
          <g class="il-float">
            <rect x="58" y="34" width="110" height="120" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            @for (r of [0, 1, 2, 3, 4]; track r) {
              <rect x="72" [attr.y]="54 + r * 18" [attr.width]="r % 2 ? 60 : 82" height="7" rx="3.5" fill="var(--border)" />
            }
            <rect class="il-highlight" x="70" y="70" width="50" height="11" rx="4" fill="var(--accent)" opacity=".45" />
          </g>
          <g class="il-pop" style="animation-delay:.4s">
            <circle cx="184" cy="112" r="24" [attr.fill]="grad" />
            <circle cx="176" cy="106" r="3" fill="#fff" /><circle cx="192" cy="106" r="3" fill="#fff" />
            <path d="M174 118q10 9 20 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" />
          </g>
        }
        @case ('speech') {
          <g class="il-float">
            <rect x="58" y="44" width="30" height="54" rx="15" [attr.fill]="grad" />
            <path d="M50 82a23 23 0 0 0 46 0M73 105v18M60 123h26" stroke="var(--text)" opacity=".55" stroke-width="4" fill="none" stroke-linecap="round" />
          </g>
          @for (b of bars; track $index) {
            <rect class="il-wave" [style.animation-delay]="$index * 0.12 + 's'" [attr.x]="114 + $index * 12" [attr.y]="90 - b / 2" width="7" [attr.height]="b" rx="3.5"
              [attr.fill]="$index % 2 ? 'var(--primary-2)' : 'var(--primary)'" />
          }
        }
        @case ('vision') {
          <g class="il-float">
            <rect x="52" y="38" width="136" height="104" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            <path d="M60 130l36-38 24 24 18-16 42 30z" fill="var(--primary-soft)" />
            <circle cx="160" cy="66" r="10" fill="var(--accent)" opacity=".8" />
            <rect x="84" y="78" width="46" height="42" rx="4" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-dasharray="6 4" class="il-dash" />
            <rect x="140" y="52" width="38" height="30" rx="4" fill="none" stroke="var(--primary-2)" stroke-width="2.5" stroke-dasharray="6 4" class="il-dash" />
            <rect class="il-scan" x="54" y="40" width="132" height="4" fill="var(--primary)" opacity=".6" />
          </g>
        }
        @case ('extract') {
          <g class="il-float">
            <rect x="30" y="40" width="70" height="96" rx="10" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            @for (r of [0, 1, 2, 3]; track r) { <rect x="42" [attr.y]="58 + r * 18" [attr.width]="r % 2 ? 34 : 46" height="6" rx="3" fill="var(--border)" /> }
          </g>
          @for (a of [0, 1, 2]; track a) {
            <circle class="il-flow-short" [style.animation-delay]="a * 0.5 + 's'" cx="112" cy="88" r="4" fill="var(--primary)" />
          }
          <g class="il-float d2">
            <rect x="140" y="44" width="78" height="90" rx="10" [attr.fill]="grad" />
            <text x="150" y="66" font-family="monospace" font-size="13" fill="#fff" font-weight="700">{{ '{' }}</text>
            @for (f of [0, 1, 2]; track f) {
              <rect class="il-pop" [style.animation-delay]="0.4 + f * 0.35 + 's'" x="158" [attr.y]="72 + f * 16" [attr.width]="f === 1 ? 36 : 48" height="7" rx="3.5" fill="#fff" opacity=".85" />
            }
            <text x="150" y="128" font-family="monospace" font-size="13" fill="#fff" font-weight="700">{{ '}' }}</text>
          </g>
        }
        @case ('foundry') {
          <g class="il-float">
            <path d="M74 118a26 26 0 0 1 4-52 34 34 0 0 1 64-6 26 26 0 0 1 26 58z" [attr.fill]="grad" />
            @for (k of [0, 1, 2]; track k) {
              <rect class="il-pop" [style.animation-delay]="k * 0.3 + 's'" [attr.x]="92 + k * 22" y="84" width="16" height="20" rx="4" fill="#fff" opacity=".9" />
            }
          </g>
          <g class="il-rocket">
            <path d="M120 170v-30" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 6" />
          </g>
        }
        @case ('code') {
          <g class="il-float">
            <rect x="44" y="36" width="152" height="108" rx="12" fill="var(--code-bg)" />
            <circle cx="58" cy="50" r="3.5" fill="#f87171" /><circle cx="70" cy="50" r="3.5" fill="#fbbf24" /><circle cx="82" cy="50" r="3.5" fill="#34d399" />
            @for (c of codeLines; track $index) {
              <rect class="il-type" [style.animation-delay]="$index * 0.35 + 's'" [attr.x]="58 + c[0]" [attr.y]="66 + $index * 14" [attr.width]="c[1]" height="6" rx="3" [attr.fill]="c[2]" />
            }
            <rect class="il-blink" x="140" y="122" width="8" height="10" fill="#e2e8f0" />
          </g>
        }
        @case ('agent') {
          <g class="il-float">
            <rect x="80" y="58" width="80" height="66" rx="18" [attr.fill]="grad" />
            <line x1="120" y1="58" x2="120" y2="42" stroke="var(--text)" stroke-width="3" opacity=".5" />
            <circle cx="120" cy="38" r="6" fill="var(--accent)" class="il-pulse" />
            <circle cx="104" cy="88" r="8" fill="#fff" /><circle cx="136" cy="88" r="8" fill="#fff" />
            <circle cx="104" cy="88" r="3.5" fill="var(--text)" class="il-look" /><circle cx="136" cy="88" r="3.5" fill="var(--text)" class="il-look" />
            <rect x="106" y="106" width="28" height="5" rx="2.5" fill="#fff" opacity=".8" />
          </g>
          <g class="il-spin slow" style="transform-origin:120px 92px">
            <circle cx="40" cy="92" r="13" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            <path d="M35 92h10M40 87v10" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round" />
            <circle cx="200" cy="92" r="13" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            <circle cx="198" cy="90" r="5" stroke="var(--primary-2)" stroke-width="2.5" fill="none" /><path d="M202 94l4 4" stroke="var(--primary-2)" stroke-width="2.5" stroke-linecap="round" />
            <circle cx="120" cy="172" r="13" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            <path d="M115 172l4 4 7-7" stroke="var(--success)" stroke-width="2.5" fill="none" stroke-linecap="round" />
          </g>
        }
        @case ('roadmap') {
          <path d="M30 150c40 0 30-50 80-50s30-50 90-58" stroke="var(--border)" stroke-width="10" fill="none" stroke-linecap="round" />
          <path d="M30 150c40 0 30-50 80-50s30-50 90-58" [attr.stroke]="grad" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="8 10" class="il-dash" />
          <g class="il-pop"><circle cx="30" cy="150" r="9" fill="var(--success)" /></g>
          <g class="il-pop" style="animation-delay:.4s"><circle cx="110" cy="100" r="9" fill="var(--primary)" /></g>
          <g class="il-float"><path d="M200 42V14" stroke="var(--text)" stroke-width="3" opacity=".6" /><path d="M200 14h22l-6 7 6 7h-22z" fill="var(--accent)" /></g>
        }
        @case ('trophy') {
          <g class="il-float">
            <path d="M92 40h56v28a28 28 0 0 1-56 0z" [attr.fill]="grad" />
            <path d="M92 48H78a12 12 0 0 0 14 20M148 48h14a12 12 0 0 1-14 20" stroke="var(--primary)" stroke-width="5" fill="none" />
            <rect x="113" y="94" width="14" height="18" fill="var(--primary)" />
            <rect x="96" y="112" width="48" height="12" rx="4" fill="var(--primary-2)" />
            <path d="M112 58l6 6 12-12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" class="il-draw" />
          </g>
          @for (c of confetti; track $index) {
            <rect class="il-confetti" [style.animation-delay]="$index * 0.3 + 's'" [attr.x]="c[0]" y="20" width="6" height="10" rx="2" [attr.fill]="c[1]" />
          }
        }
        @case ('quiz') {
          <g class="il-float">
            <rect x="64" y="30" width="112" height="124" rx="14" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            @for (r of [0, 1, 2]; track r) {
              <rect x="80" [attr.y]="54 + r * 32" width="18" height="18" rx="5" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />
              <path class="il-draw" [style.animation-delay]="r * 0.5 + 's'" [attr.d]="'M84 ' + (63 + r * 32) + 'l4 4 7-8'" stroke="var(--success)" stroke-width="3" fill="none" stroke-linecap="round" />
              <rect x="108" [attr.y]="59 + r * 32" [attr.width]="r === 1 ? 40 : 52" height="7" rx="3.5" fill="var(--border)" />
            }
          </g>
        }
        @case ('summary') {
          <g class="il-float d3"><rect x="86" y="34" width="96" height="70" rx="12" fill="var(--primary-2)" opacity=".35" transform="rotate(8 134 69)" /></g>
          <g class="il-float d2"><rect x="74" y="46" width="96" height="70" rx="12" fill="var(--primary)" opacity=".45" transform="rotate(-6 122 81)" /></g>
          <g class="il-float">
            <rect x="62" y="62" width="104" height="76" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="2" />
            <rect x="76" y="80" width="56" height="8" rx="4" [attr.fill]="grad" />
            <rect x="76" y="96" width="74" height="6" rx="3" fill="var(--border)" />
            <rect x="76" y="110" width="62" height="6" rx="3" fill="var(--border)" />
          </g>
        }
      }
    </svg>
  `,
})
export class Illo {
  readonly name = input.required<IlloName>();
  /** Unique gradient id per instance, so several illustrations can share a page. */
  protected readonly gid = `il-grad-${++seq}`;
  protected readonly grad = `url(#${this.gid})`;

  protected readonly grid = [
    { x: 52, y: 40, color: 'var(--primary)' },
    { x: 106, y: 40, color: 'var(--primary-2)' },
    { x: 160, y: 40, color: 'var(--accent)' },
    { x: 52, y: 96, color: 'var(--success)' },
    { x: 106, y: 96, color: 'var(--warn)' },
    { x: 160, y: 96, color: 'var(--danger)' },
  ];
  protected readonly nodes = [
    [104, 72], [136, 72], [120, 90], [104, 108], [136, 108],
  ];
  protected readonly bars = [24, 46, 70, 52, 84, 40, 60, 30];
  protected readonly codeLines: [number, number, string][] = [
    [0, 40, '#c084fc'], [10, 70, '#60a5fa'], [10, 54, '#34d399'], [20, 62, '#fbbf24'], [10, 44, '#60a5fa'], [0, 30, '#c084fc'],
  ];
  protected readonly confetti: [number, string][] = [
    [50, 'var(--primary)'], [76, 'var(--accent)'], [160, 'var(--primary-2)'], [186, 'var(--success)'], [118, 'var(--warn)'], [206, 'var(--danger)'],
  ];
}
