import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TranslationService } from './translation.service';
import { Lang, SUPPORTED_LANGS } from './translation.types';

export const langGuard: CanActivateFn = async (route) => {
  const translationService = inject(TranslationService);
  const router = inject(Router);

  const lang = route.paramMap.get('lang') as Lang;

  if (!SUPPORTED_LANGS.includes(lang)) {
    return router.createUrlTree([translationService.$lang(), 'today']);
  }

  if (lang !== translationService.$lang() || !translationService.$loaded()) {
    await translationService.load(lang);
  }

  return true;
};
