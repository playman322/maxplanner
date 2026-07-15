import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslationService } from './translation.service';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  private translateService = inject(TranslationService);

  transform(key: string, params?: Record<string, string | number>): string {
    return this.translateService.translate(key, params);
  }
}
