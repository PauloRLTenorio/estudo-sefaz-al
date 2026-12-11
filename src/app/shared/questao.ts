import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { QUESTAO, Questao } from '../data';
import { Marca, Store } from '../core/store';

/** divide o enunciado para destacar o trecho que decide a resposta */
export function partes(q: Questao): [string, string, string] {
  const i = q.chave ? q.texto.indexOf(q.chave) : -1;
  if (i < 0) return [q.texto, '', ''];
  return [q.texto.slice(0, i), q.chave!, q.texto.slice(i + q.chave!.length)];
}

@Component({
  selector: 'app-questao',
  template: `
    @if (q(); as x) {
      <article class="cartao" [class.certa]="marca() && marca() !== 'B' && ok()" [class.errada]="marca() && marca() !== 'B' && !ok()">
        <p class="topo"><span class="chip">{{ x.banca }}</span></p>
        @if (intro()) { <p class="intro">💬 {{ intro() }}</p> }
        <p class="enunciado">
          @if (marca()) {
            {{ trechos()[0] }}<mark>{{ trechos()[1] }}</mark>{{ trechos()[2] }}
          } @else {
            {{ x.texto }}
          }
        </p>

        @if (!marca()) {
          <div class="botoes">
            <button class="resp c" (click)="responder('C')">✓ Certo</button>
            <button class="resp e" (click)="responder('E')">✗ Errado</button>
          </div>
          <div class="linha meio"><button class="p liso" (click)="responder('B')">Deixar em branco</button></div>
        } @else {
          <div class="msg entra" [class.ok]="marca() !== 'B' && ok()" [class.ruim]="marca() !== 'B' && !ok()" role="status">
            <p><strong>{{ marca() === 'B' ? 'Em branco.' : ok() ? 'Você acertou!' : 'Você errou.' }}</strong> Gabarito: <b>{{ x.certo ? 'CERTO' : 'ERRADO' }}</b></p>
            <p>{{ x.porque }}</p>
            @if (x.nota) { <p class="mini">⚠ {{ x.nota }}</p> }
          </div>
          <div class="linha fim refazer"><button class="p" (click)="marca.set(null)">↺ Refazer</button></div>
        }
      </article>
    }
  `,
  styles: `
    :host { display: block; }
    .certa { border-left: 6px solid var(--ok-linha); }
    .errada { border-left: 6px solid var(--ruim-linha); }
    .topo { margin-bottom: 10px; }
    .intro { background: var(--sup2); border-radius: 11px; padding: 9px 12px; font-size: 0.93rem; }
    .enunciado { font-size: 1.08rem; line-height: 1.65; }
    mark { background: var(--aviso-bg); color: inherit; border-bottom: 3px solid var(--aviso-linha); border-radius: 3px; }
    .botoes { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 4px; }
    .resp { min-height: 54px; font-size: 1.05rem; border-width: 2px; }
    .resp.c { border-color: var(--ok-linha); }
    .resp.e { border-color: var(--ruim-linha); }
    .refazer { margin-top: 10px; }
  `,
})
export class QuestaoCartao {
  private readonly store = inject(Store);
  readonly id = input.required<string>();
  readonly intro = input<string>();
  readonly q = computed(() => QUESTAO.get(this.id()));
  readonly trechos = computed(() => partes(this.q()!));

  /** começa com a última resposta guardada; "refazer" limpa só a tela */
  readonly marca = linkedSignal<Marca | null>(() => {
    const id = this.id();
    return this.store.estado().respostas[id]?.r ?? null;
  });
  readonly ok = computed(() => (this.marca() === 'C') === this.q()!.certo);

  responder(r: Marca) {
    const ok = r !== 'B' && (r === 'C') === this.q()!.certo;
    this.store.responder(this.id(), r, ok);
    this.marca.set(r);
  }
}
