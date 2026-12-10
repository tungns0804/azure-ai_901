import { Injectable, inject, signal } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';

/** Tracks route navigation so the shell can show a progress bar and a spinner. */
@Injectable({ providedIn: 'root' })
export class LoadingService {
  /** True while a route (and its lazy chunk) is loading. */
  readonly navigating = signal(false);
  /** True only when a navigation takes long enough to be noticed (avoids flicker). */
  readonly slow = signal(false);
  private slowTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationStart) {
        this.navigating.set(true);
        clearTimeout(this.slowTimer);
        this.slowTimer = setTimeout(() => this.slow.set(true), 180);
      } else if (e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError) {
        clearTimeout(this.slowTimer);
        this.navigating.set(false);
        this.slow.set(false);
      }
    });
  }
}
