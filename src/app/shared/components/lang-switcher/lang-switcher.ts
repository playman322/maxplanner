import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslationService, Lang, SUPPORTED_LANGS } from '../../i18n';

@Component({
  selector: 'app-lang-switcher',
  standalone: true,
  templateUrl: './lang-switcher.html',
  styleUrl: './lang-switcher.scss',
})
export class LangSwitcherComponent {
  private translationService = inject(TranslationService);
  private router = inject(Router);

  readonly currentLang = this.translationService.lang;
  readonly langs: Lang[] = SUPPORTED_LANGS;

  switchTo(lang: Lang): void {
    if (lang === this.currentLang()) return;
    const segments = this.router.url.split('/').filter(Boolean);
    const page = segments[1] ?? 'today';
    this.router.navigate([lang, page]);
  }
}
