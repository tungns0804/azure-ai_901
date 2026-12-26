import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18n } from './core/i18n.service';
import { ThemeService } from './core/theme.service';
import { ProgressService } from './core/progress.service';
import { LoadingService } from './core/loading.service';
import { ToastService } from './core/toast.service';
import { Icon, IconName } from './shared/icon';
import { Prefs } from './shared/prefs';
import { loadAllLessons } from './data/lessons';
import { UiKey } from './data/ui-text';

interface NavItem {
  path: string;
  icon: IconName;
  key: UiKey;
  exact?: boolean;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon, Prefs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {
  protected readonly i18n = inject(I18n);
  protected readonly progress = inject(ProgressService);
  protected readonly loading = inject(LoadingService);
  protected readonly toast = inject(ToastService);
  // Injected so the saved theme is applied at start-up.
  private readonly theme = inject(ThemeService);

  /** The summary needs every lesson: start the download while the pointer is on its way to click. */
  protected warm(path: string): void {
    if (path === '/summary') loadAllLessons().catch(() => undefined);
  }

  protected readonly nav: NavItem[] = [
    { path: '/', icon: 'home', key: 'nav.home', exact: true },
    { path: '/roadmap', icon: 'map', key: 'nav.roadmap' },
    { path: '/learn', icon: 'book', key: 'nav.learn' },
    { path: '/architecture', icon: 'grid', key: 'nav.arch' },
    { path: '/summary', icon: 'layers', key: 'nav.summary' },
    { path: '/practice', icon: 'target', key: 'nav.practice' },
  ];
}
