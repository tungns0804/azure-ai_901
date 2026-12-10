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
      meta?.setAttribute('content', theme === 'light' ? '#f5f7fc' : theme === 'dark' ? '#0b1020' : '#1b1510');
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
