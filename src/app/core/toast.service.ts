import { Injectable, signal } from '@angular/core';
import { IconName } from '../shared/icon';

export interface Toast {
  id: number;
  text: string;
  icon: IconName;
  kind: 'ok' | 'info' | 'warn';
}

/** Small confirmation messages, so every click gives visible feedback. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);
  private seq = 0;

  show(text: string, icon: IconName = 'check', kind: Toast['kind'] = 'ok', ms = 2400): void {
    const id = ++this.seq;
    this.toasts.update((t) => [...t.slice(-2), { id, text, icon, kind }]);
    setTimeout(() => this.dismiss(id), ms);
  }

  dismiss(id: number): void {
    this.toasts.update((t) => t.filter((x) => x.id !== id));
  }
}
