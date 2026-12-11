import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AULA } from '../data';
import { LAB, LABS } from '../labs/registro';
import { LabCartao } from '../shared/lab';

@Component({
  selector: 'page-labs',
  imports: [RouterLink, LabCartao],
  template: `
    @if (lab(); as l) {
      <div class="pagina">
        <p class="mini"><a routerLink="/labs">← Todas as simulações</a></p>
        @for (x of [l.id]; track x) { <app-lab [id]="x" /> }
        <div class="entre nav">
          <a class="botao" [routerLink]="['/labs', vizinho(-1).id]" [title]="vizinho(-1).titulo">← Anterior</a>
          <a class="botao" [routerLink]="['/aula', l.aula]">Ver a aula: {{ aulaDe(l.aula) }}</a>
          <a class="botao" [routerLink]="['/labs', vizinho(1).id]" [title]="vizinho(1).titulo">Próxima →</a>
        </div>
      </div>
    } @else {
      <div class="pagina larga">
        <h1>Simulações</h1>
        <p class="suave">Mexer é o jeito mais rápido de entender. Cada uma leva um ou dois minutos.</p>
        <div class="grade">
          @for (l of labs; track l.id) {
            <a class="cartao item" [routerLink]="['/labs', l.id]">
              <span class="ico" aria-hidden="true">{{ l.icone }}</span>
              <span><b>{{ l.titulo }}</b><small>{{ aulaDe(l.aula) }}</small></span>
            </a>
          }
        </div>
      </div>
    }
  `,
  styles: `
    .grade { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); }
    .item { display: flex; gap: 12px; align-items: center; text-decoration: none; color: inherit; margin: 0; padding: 14px; }
    .item:hover { border-color: var(--acc); }
    .item .ico { font-size: 1.7rem; }
    .item small { display: block; color: var(--suave); }
    .nav { margin-top: 14px; }
  `,
})
export class LabsPage {
  readonly id = input<string>();
  readonly labs = LABS;
  readonly lab = computed(() => LAB.get(this.id() ?? ''));

  aulaDe(id: string) {
    return AULA.get(id)?.curto ?? '';
  }
  vizinho(d: number) {
    const i = LABS.findIndex((l) => l.id === this.id());
    return LABS[(i + d + LABS.length) % LABS.length];
  }
}
