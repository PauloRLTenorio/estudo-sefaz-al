import { Pipe, PipeTransform, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/** só para o HTML das aulas, que é fixo e faz parte do próprio site */
@Pipe({ name: 'seguro' })
export class SeguroPipe implements PipeTransform {
  private readonly s = inject(DomSanitizer);
  transform(html: string): SafeHtml {
    return this.s.bypassSecurityTrustHtml(html);
  }
}
