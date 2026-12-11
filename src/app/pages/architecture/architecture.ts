import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n.service';
import { AI_VS_AZURE, ARCHITECTURES } from '../../data/architectures';
import { getLesson } from '../../data/content';
import { Icon } from '../../shared/icon';
import { Illo } from '../../shared/illo';
import { ArchPlayer } from './arch-player';
import { Rich } from '../../shared/rich';

@Component({
  selector: 'app-architecture',
  imports: [RouterLink, Icon, Illo, ArchPlayer, Rich],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './architecture.html',
  styleUrl: './architecture.scss',
})
export class ArchitecturePage {
  protected readonly i18n = inject(I18n);
  protected readonly archs = ARCHITECTURES;
  protected readonly vs = AI_VS_AZURE;
  protected readonly selected = signal(ARCHITECTURES[0].id);
  protected readonly arch = computed(() => ARCHITECTURES.find((a) => a.id === this.selected())!);
  protected readonly lesson = computed(() => getLesson(this.arch().lesson));
}
