import { Injectable, effect, signal } from '@angular/core';
import { L, Lang } from './models';
import { UI, UiKey } from '../data/ui-text';

const KEY = 'ai901.lang';

@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<Lang>(this.initial());

  constructor() {
    effect(() => {
      const lang = this.lang();
      localStorage.setItem(KEY, lang);
      document.documentElement.lang = lang;
    });
  }

  /** Translate a UI key. `{n}` style params are replaced. */
  t(key: UiKey, params?: Record<string, string | number>): string {
    let s = UI[key][this.lang()];
    if (params) for (const [k, v] of Object.entries(params)) s = s.replace(`{${k}}`, String(v));
    return s;
  }

  /** Pick the current language from a bilingual value. */
  p(v: L | undefined): string {
    return v ? v[this.lang()] : '';
  }

  set(lang: Lang): void {
    this.lang.set(lang);
  }

  private initial(): Lang {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'en' || fromUrl === 'vi') return fromUrl;
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'vi') return saved;
    return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en';
  }
}
