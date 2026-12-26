import { Injectable, effect, signal } from '@angular/core';
import { Theme } from './models';

const KEY = 'ai901.theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(this.initial());

  constructor() {
    effect(() => {
      const theme = this.theme();
      localStorage.setItem(KEY, theme);
      document.documentElement.dataset['theme'] = theme;
      const meta = document.querySelector('meta[name="theme-color"]');
      meta?.setAttribute('content', theme === 'light' ? '#edf0f5' : theme === 'dark' ? '#090c11' : '#140f0a');
    });
  }

  set(theme: Theme): void {
    this.theme.set(theme);
  }

  private initial(): Theme {
    const fromUrl = new URLSearchParams(location.search).get('theme');
    if (fromUrl === 'light' || fromUrl === 'dark' || fromUrl === 'night') return fromUrl;
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'night') return saved;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
