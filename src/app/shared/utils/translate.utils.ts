import { NestedTranslations, TranslationMap } from '../i18n';

export function flattenTranslations(nested: NestedTranslations, prefix = ''): TranslationMap {
  const result: TranslationMap = {};

  for (const [key, value] of Object.entries(nested)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      result[path] = value;
    } else {
      Object.assign(result, flattenTranslations(value, path));
    }
  }

  return result;
}
