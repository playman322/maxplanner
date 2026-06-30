import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Lang, TranslationMap, SUPPORTED_LANGS, DEFAULT_LANG } from './translation.types';

const STORAGE_KEY = 'mp_lang';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private http = inject(HttpClient);

  private _lang = signal<Lang>(this.resolveInitialLang());
  private _translations = signal<TranslationMap>({});
  private _loaded = signal(false);

  readonly currentLang = this._lang.asReadonly();
  readonly loaded = this._loaded.asReadonly();

  async load(lang: Lang): Promise<void> {
    const translations = await firstValueFrom(
      this.http.get<TranslationMap>(`/assets/i18n/${lang}.json`),
    );
    this._translations.set(translations);
    this._lang.set(lang);
    this._loaded.set(true);
    localStorage.setItem(STORAGE_KEY, lang);
  }

  t(key: string, params?: Record<string, string | number>): string {
    const keys = key.split('.');
    let value: unknown = this._translations();

    for (const k of keys) {
      if (value !== null && typeof value === 'object') {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }

    if (typeof value !== 'string') return key;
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
