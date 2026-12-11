import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AULA, AULAS } from '../data';
import { INTERVALOS, Store } from '../core/store';
import { embaralhar } from '../core/util';

interface Cartao {
  id: string;
  aula: string;
  p: string;
  r: string;
}

const CARTOES: Cartao[] = AULAS.flatMap((a) => a.cartoes.map(([p, r], i) => ({ id: `${a.id}-${i}`, aula: a.id, p, r })));

@Component({
  selector: 'page-revisao',
  imports: [RouterLink],
  template: `
    <div class="pagina">
      <h1>Revisão</h1>
      <div class="linha abas" role="tablist">
        <button role="tab" [attr.aria-pressed]="aba() === 'cartoes'" (click)="aba.set('cartoes')">🃏 Cartões</button>
        <button role="tab" [attr.aria-pressed]="aba() === 'pegadinhas'" (click)="aba.set('pegadinhas')">⚠ Pegadinhas</button>
        <button role="tab" [attr.aria-pressed]="aba() === 'resumos'" (click)="aba.set('resumos')">📌 Resumos</button>
      </div>

      @switch (aba()) {
        @case ('cartoes') {
          <label class="mini filtro">Assunto
            <select (change)="escolher($any($event.target).value)">
              <option value="" [selected]="!filtro()">Todos ({{ totalCartoes }} cartões)</option>
              @for (a of aulas; track a.id) { <option [value]="a.id" [selected]="filtro() === a.id">{{ a.num }}. {{ a.curto }}</option> }
            </select>
          </label>

          @if (atual(); as c) {
            <p class="mini suave">Faltam {{ fila().length }} nesta rodada · {{ aulaCurta(c.aula) }}</p>
            <button class="cartao flash" [class.virado]="virado()" (click)="virado.set(!virado())">
              <small>{{ virado() ? 'Resposta' : 'Pergunta' }}</small>
              <span>{{ virado() ? c.r : c.p }}</span>
              <small>{{ virado() ? c.p : 'toque para virar' }}</small>
            </button>
            @if (virado()) {
              <div class="notas entra">
                <button class="errei" (click)="nota('errei')">Errei<small>hoje de novo</small></button>
                <button class="quase" (click)="nota('quase')">Quase<small>em breve</small></button>
                <button class="sabia" (click)="nota('sabia')">Sabia<small>mais tarde</small></button>
              </div>
            } @else {
              <p class="centro mini suave">Responda em voz alta antes de virar.</p>
            }
          } @else {
            <div class="msg ok"><p><strong>Rodada concluída!</strong> Nada para revisar agora neste assunto. Os cartões voltam em {{ intervalos }} dias, conforme você for acertando.</p></div>
            <div class="linha meio refazer"><button (click)="rodada(true)">Revisar todos mesmo assim</button></div>
          }
        }
        @case ('pegadinhas') {
          @for (a of aulas; track a.id) {
            <section class="cartao">
              <h3>{{ a.icone }} <a [routerLink]="['/aula', a.id]">{{ a.curto }}</a></h3>
              <ul>@for (p of a.pegadinhas; track p) { <li>{{ p }}</li> }</ul>
            </section>
          }
        }
        @case ('resumos') {
          <div class="linha fim"><button class="p" (click)="imprimir()">🖨 Imprimir</button></div>
          @for (a of aulas; track a.id) {
            <section class="cartao">
              <h3>{{ a.icone }} <a [routerLink]="['/aula', a.id]">{{ a.num }}. {{ a.titulo }}</a></h3>
              <p>{{ a.em30s }}</p>
            </section>
          }
        }
      }
    </div>
  `,
  styles: `
    .abas { margin-bottom: 14px; }
    .filtro { display: block; font-weight: 700; margin-bottom: 8px; }
    select { display: block; width: 100%; font: inherit; padding: 8px; border-radius: 10px; border: 1px solid var(--linha); background: var(--sup); color: var(--tinta); margin-top: 3px; min-height: 44px; }
    .flash { width: 100%; min-height: 230px; flex-direction: column; justify-content: space-between; gap: 14px; text-align: center; font-weight: 400; padding: 22px 18px; }
    .flash span { font-size: 1.3rem; line-height: 1.45; font-weight: 600; }
    .flash small { color: var(--suave); }
    .flash.virado { border-color: var(--acc); background: var(--prim-fraco); }
    .notas { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-top: 12px; }
    .notas button { flex-direction: column; gap: 2px; min-height: 58px; border-width: 2px; }
    .notas small { font-weight: 400; font-size: 0.72rem; }
    .errei { border-color: var(--ruim-linha); }
    .quase { border-color: var(--aviso-linha); }
    .sabia { border-color: var(--ok-linha); }
    .refazer { margin-top: 10px; }
    section h3 { margin-bottom: 6px; }
    section ul { margin: 0; padding-left: 1.2em; }
    section li { margin: 4px 0; }
    section p { margin: 0; }
  `,
})
export class RevisaoPage {
  readonly aula = input<string>();
  private readonly store = inject(Store);
  readonly aulas = AULAS;
  readonly totalCartoes = CARTOES.length;
  readonly intervalos = INTERVALOS.slice(1).join(', ');
  readonly aba = signal<'cartoes' | 'pegadinhas' | 'resumos'>('cartoes');
  readonly virado = signal(false);
  readonly filtro = linkedSignal(() => this.aula() ?? '');
  readonly fila = linkedSignal<string, Cartao[]>({ source: this.filtro, computation: (f) => this.montar(f, false) });
  readonly atual = computed(() => this.fila()[0]);

  private montar(filtro: string, todos: boolean): Cartao[] {
    const guardados = this.store.estado().cartoes;
    const agora = Date.now();
    const doAssunto = CARTOES.filter((c) => !filtro || c.aula === filtro);
    return embaralhar(todos ? doAssunto : doAssunto.filter((c) => !guardados[c.id] || guardados[c.id].proxima <= agora));
  }

  escolher(f: string) {
    this.virado.set(false);
    this.filtro.set(f);
  }
  rodada(todos: boolean) {
    this.virado.set(false);
    this.fila.set(this.montar(this.filtro(), todos));
  }
  nota(n: 'errei' | 'quase' | 'sabia') {
    const c = this.atual();
    this.store.avaliarCartao(c.id, n);
    this.virado.set(false);
    // quem errou volta ao fim da fila desta rodada
    this.fila.update(([primeiro, ...resto]) => (n === 'errei' ? [...resto, primeiro] : resto));
  }
  aulaCurta(id: string) {
    return AULA.get(id)?.curto;
  }
  imprimir() {
    window.print();
  }
}
