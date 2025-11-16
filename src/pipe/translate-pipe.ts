import { Pipe, PipeTransform } from '@angular/core';
import { TranslationService } from '../app/services/translation-service';

@Pipe({
  name: 'translate',
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  constructor(private translationSrv: TranslationService) {}

  transform(key: string, params?: { [key: string]: string }): string {
    return this.translationSrv.translate(key, params);
  }
}
