import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { flattenTranslations } from '../utils/translate.utils';
import {
  Lang,
  TranslationMap,
  NestedTranslations,
  SUPPORTED_LANGS,
  DEFAULT_LANG,
} from './translation.types';

const STORAGE_KEY = 'mp_lang';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private http = inject(HttpClient);

  readonly $lang = signal<Lang>(this.resolveInitialLang());
  readonly $loaded = signal(false);

  private $translations = signal<TranslationMap>({});

  async load(lang: Lang): Promise<void> {
    const nested = await firstValueFrom(
      this.http.get<NestedTranslations>(`/assets/i18n/${lang}.json`),
    );
    this.$translations.set(flattenTranslations(nested));
    this.$lang.set(lang);
    this.$loaded.set(true);
    localStorage.setItem(STORAGE_KEY, lang);
  }

  translate(key: string, params?: Record<string, string | number>): string {
    const value = this.$translations()[key];
    if (value === null || value === undefined) return key;
    if (!params) return value;

    return value.replace(/\{\{(\w+)\}\}/g, (_, p) => String(params[p] ?? ''));
  }

  private resolveInitialLang(): Lang {
    const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
    const browser = navigator.language.slice(0, 2) as Lang;
    if (SUPPORTED_LANGS.includes(browser)) return browser;
    return DEFAULT_LANG;
  }
}
