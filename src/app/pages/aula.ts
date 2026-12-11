import { Component, HostListener, computed, inject, input, linkedSignal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AREAS, AULA, AULAS, Passo } from '../data';
import { Store } from '../core/store';
import { Voz } from '../core/voz';
import { LabCartao } from '../shared/lab';
import { QuestaoCartao } from '../shared/questao';
import { SeguroPipe } from '../shared/seguro';
import { TesteRapido } from '../shared/teste';

@Component({
  selector: 'page-aula',
  imports: [RouterLink, LabCartao, QuestaoCartao, TesteRapido, SeguroPipe],
  template: `
    @if (aula(); as a) {
      <div class="pagina" [class.compacto]="!tudo() && indice() > 0" [style.--acc]="'var(--' + a.area + ')'">
        <p class="trilha mini"><a routerLink="/">Início</a> › {{ area() }} › Aula {{ a.num }} de {{ total }}</p>
        <h1><span aria-hidden="true">{{ a.icone }}</span> {{ a.titulo }}</h1>
        <div class="linha etiquetas">
          <span class="chip">{{ a.minutos }} min</span>
          @if (a.destaque) { <span class="chip quente">{{ a.destaque }}</span> }
          @if (store.estado().feitas[a.id]) { <span class="chip ok">✓ concluída</span> }
        </div>

        @if (tudo() || indice() === 0) {
          <div class="msg em30"><p><strong>Em 30 segundos:</strong> {{ a.em30s }}</p></div>
        }

        <div class="nav-topo">
          <div class="entre mini">
            <span class="suave">{{ tudo() ? 'Aula inteira' : 'Parte ' + (indice() + 1) + ' de ' + a.passos.length }}</span>
            <button class="p liso" (click)="alternarModo()">{{ tudo() ? '▤ Ver por partes' : '☰ Ver tudo' }}</button>
          </div>
          @if (!tudo()) {
            <div class="pontos">
              @for (p of a.passos; track $index) {
                <button [class.on]="$index === indice()" [class.visto]="$index < indice()" (click)="ir($index)" [attr.aria-label]="'Parte ' + ($index + 1) + ': ' + nome(p)" [attr.aria-current]="$index === indice() ? 'step' : null" [title]="nome(p)"><i></i></button>
              }
            </div>
          }
        </div>

        @for (p of visiveis(); track p) {
          <div class="bloco entra">
            @switch (p.tipo) {
              @case ('texto') {
                <section class="cartao texto">
                  <div class="entre">
                    <h2>{{ p.titulo }}</h2>
                    @if (voz.disponivel) {
                      <button class="p liso ouvir" (click)="voz.alternar(p.titulo + '. ' + p.html)">{{ voz.falando() ? '⏹ Parar' : '🔊 Ouvir' }}</button>
                    }
                  </div>
                  <div [innerHTML]="p.html | seguro"></div>
                </section>
              }
              @case ('lab') { <app-lab [id]="p.lab" /> }
              @case ('teste') { <app-teste [itens]="p.itens" /> }
              @case ('questao') { <app-questao [id]="p.id" [intro]="p.intro" /> }
              @case ('resumo') {
                <section class="cartao resumo">
                  <span class="chip">📌 Para levar</span>
                  <h2>O resumo desta aula</h2>
                  <ul>@for (r of p.itens; track r) { <li>{{ r }}</li> }</ul>
                  <h3>⚠ Pegadinhas</h3>
                  <ul class="peg">@for (r of a.pegadinhas; track r) { <li>{{ r }}</li> }</ul>
                </section>
              }
            }
          </div>
        }

        @if (tudo() || ultimo()) {
          <section class="cartao fim">
            @if (store.estado().feitas[a.id]) {
              <p><b>✓ Aula concluída.</b>&ngsp;<button class="p liso" (click)="store.concluir(a.id, false)">desfazer</button></p>
            } @else {
              <button class="prim" (click)="concluir()">✓ Concluir aula</button>
            }
            <div class="linha meio">
              <a class="botao" routerLink="/revisao" [queryParams]="{ aula: a.id }">🔁 Cartões desta aula</a>
              @if (seguinte(); as s) {
                <a class="botao prim" [routerLink]="['/aula', s.id]">Próxima: {{ s.curto }} →</a>
              } @else {
                <a class="botao prim" routerLink="/simulado">Fazer o simulado →</a>
              }
            </div>
          </section>
        }

        @if (!tudo()) {
          <div class="passo-nav">
            <button (click)="ir(indice() - 1)" [disabled]="indice() === 0">← Voltar</button>
            <span class="mini suave">{{ indice() + 1 }}/{{ a.passos.length }}</span>
            <button class="prim" (click)="ir(indice() + 1)" [disabled]="ultimo()">Avançar →</button>
          </div>
        }
      </div>
    }
  `,
  styles: `
    .compacto h1 { font-size: 1.05rem; color: var(--suave); margin-bottom: 8px; }
    .compacto .etiquetas { display: none; }
    .trilha { margin-bottom: 8px; color: var(--suave); }
    .etiquetas { margin-bottom: 10px; }
    .em30 { border-left: 5px solid var(--acc); margin: 0 0 12px; }
    .nav-topo { margin-bottom: 10px; }
    .pontos { display: flex; gap: 3px; }
    .pontos button { flex: 1; min-height: 24px; min-width: 0; padding: 0; background: none; border: 0; border-radius: 4px; }
    .pontos i { display: block; width: 100%; height: 7px; border-radius: 99px; background: var(--linha); }
    .pontos .visto i { background: color-mix(in srgb, var(--acc) 45%, var(--linha)); }
    .pontos .on i { background: var(--acc); height: 11px; }
    .bloco + .bloco { margin-top: 14px; }
    .texto h2 { margin: 0 0 8px; }
    .ouvir { flex: none; }
    .resumo { border-top: 5px solid var(--acc); }
    .resumo h2 { margin-top: 8px; }
    .resumo li { margin: 5px 0; }
    .peg li::marker { content: '⚠  '; color: var(--aviso); }
    .fim { margin-top: 14px; text-align: center; display: grid; gap: 12px; justify-items: center; }
    .fim p { margin: 0; }
    .passo-nav { position: sticky; bottom: calc(64px + env(safe-area-inset-bottom)); z-index: 20; display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: center;
      margin: 16px -14px 0; padding: 10px 14px; background: color-mix(in srgb, var(--bg) 92%, transparent); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-top: 1px solid var(--linha); }
    @media (min-width: 720px) { .passo-nav { bottom: 0; margin-left: 0; margin-right: 0; padding-left: 0; padding-right: 0; } }
  `,
})
export class AulaPage {
  readonly id = input.required<string>();
  readonly store = inject(Store);
  readonly voz = inject(Voz);
  private readonly router = inject(Router);
  readonly total = AULAS.length;

  readonly aula = computed(() => {
    const a = AULA.get(this.id());
    if (!a) this.router.navigateByUrl('/');
    return a;
  });
  readonly area = computed(() => AREAS.find((x) => x.id === this.aula()?.area)?.nome);
  readonly seguinte = computed(() => AULAS[this.aula()!.num]);
  readonly tudo = computed(() => this.store.prefs().tudoJunto);

  /** retoma na parte em que parou; ao abrir uma aula já concluída, começa do início */
  readonly indice = linkedSignal<string, number>({
    source: this.id,
    computation: (id) => {
      const a = AULA.get(id);
      if (!a) return 0;
      const guardado = this.store.estado().passo[id] ?? 0;
      return guardado >= a.passos.length - 1 ? 0 : guardado;
    },
  });
  readonly ultimo = computed(() => this.indice() >= (this.aula()?.passos.length ?? 1) - 1);
  readonly visiveis = computed<Passo[]>(() => {
    const a = this.aula();
    if (!a) return [];
    return this.tudo() ? a.passos : [a.passos[this.indice()]];
  });

  nome(p: Passo) {
    switch (p.tipo) {
      case 'texto': return p.titulo;
      case 'lab': return 'Simulação';
      case 'teste': return 'Teste rápido';
      case 'questao': return 'Questão da banca';
      case 'resumo': return 'Resumo';
    }
  }

  ir(i: number) {
    const a = this.aula()!;
    const n = Math.max(0, Math.min(a.passos.length - 1, i));
    this.voz.parar();
    this.indice.set(n);
    this.store.verPasso(a.id, n);
    window.scrollTo({ top: 0 });
  }

  alternarModo() {
    this.store.pref({ tudoJunto: !this.tudo() });
  }

  concluir() {
    this.store.concluir(this.aula()!.id);
  }

  @HostListener('document:keydown', ['$event'])
  teclas(ev: KeyboardEvent) {
    const alvo = ev.target as HTMLElement;
    if (this.tudo() || ev.metaKey || ev.ctrlKey || ev.altKey || ['INPUT', 'TEXTAREA', 'SELECT'].includes(alvo.tagName)) return;
    if (ev.key === 'ArrowRight') this.ir(this.indice() + 1);
    if (ev.key === 'ArrowLeft') this.ir(this.indice() - 1);
  }
}
