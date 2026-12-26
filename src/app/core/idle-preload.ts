import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { EMPTY, Observable, catchError, switchMap } from 'rxjs';

/**
 * Downloads the small menu pages once the browser is idle, so a menu click has nothing to wait for.
 * Only the page code: lesson text and question data still load when they are opened.
 */
@Injectable({ providedIn: 'root' })
export class IdlePreload implements PreloadingStrategy {
  private readonly idle = new Observable<void>((sub) => {
    const go = () => (sub.next(), sub.complete());
    if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 3000 });
    else setTimeout(go, 1000);
  });

  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!route.data?.['preload'] || saveData) return EMPTY;
    return this.idle.pipe(switchMap(load), catchError(() => EMPTY));
  }
}
