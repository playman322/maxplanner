export const SUPPORTED_LANGS: Lang[] = ['en', 'ru'];
export const DEFAULT_LANG: Lang = 'ru';

export type Lang = 'en' | 'ru';

export type TranslationMap = Record<string, string>;

export type NestedTranslations = {
  [key: string]: string | NestedTranslations;
};
