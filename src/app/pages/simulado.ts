import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AULA, AULAS, QUESTOES } from '../data';
import { Marca, Store } from '../core/store';
import { embaralhar, relogio } from '../core/util';

interface Item {
  texto: string;
  certo: boolean;
  porque: string;
  fonte: string;
  aula: string;
  id?: string;
}

const BANCA: Item[] = QUESTOES.map((q) => ({ texto: q.texto, certo: q.certo, porque: q.porque, fonte: q.banca, aula: q.aula, id: q.id }));
const TREINO: Item[] = AULAS.flatMap((a) =>
  a.passos.flatMap((p) => (p.tipo === 'teste' ? p.itens.map((it) => ({ ...it, fonte: 'Afirmativa de treino', aula: a.id })) : [])),
);

@Component({
  selector: 'page-simulado',
  imports: [RouterLink],
  template: `
    <div class="pagina">
      @switch (fase()) {
        @case ('montar') {
          <h1>Simulado Certo ou Errado</h1>
          <p class="suave">Como na banca: <b>cada errada anula uma certa</b>, e deixar em branco não tira ponto. As respostas só aparecem no final.</p>
          <section class="cartao">
            <h3>Origem das afirmativas</h3>
            <div class="linha">
              <button class="p" [attr.aria-pressed]="origem() === 'banca'" (click)="origem.set('banca')">Só questões da banca ({{ nBanca }})</button>
              <button class="p" [attr.aria-pressed]="origem() === 'tudo'" (click)="origem.set('tudo')">Banca + treino ({{ nBanca + nTreino }})</button>
            </div>
            <h3 class="sep">Quantidade</h3>
            <div class="linha">
              @for (n of [10, 20, 30, 0]; track n) {
                <button class="p" [attr.aria-pressed]="qtd() === n" (click)="qtd.set(n)">{{ n || 'Todas' }}</button>
              }
            </div>
            <div class="linha meio sep"><button class="prim" (click)="comecar()">Começar</button></div>
          </section>
          @if (store.estado().simulados.length) {
            <section class="cartao">
              <h3>Seus últimos simulados</h3>
              <div class="rola">
                <table>
                  <tr><th>Quando</th><th>Certas</th><th>Erradas</th><th>Branco</th><th>Líquido</th><th>Tempo</th></tr>
                  @for (s of store.estado().simulados.slice(0, 6); track s.quando) {
                    <tr><td>{{ data(s.quando) }}</td><td>{{ s.certas }}</td><td>{{ s.erradas }}</td><td>{{ s.brancas }}</td><td><b>{{ s.certas - s.erradas }}</b>/{{ s.total }}</td><td>{{ tempoDe(s.segundos) }}</td></tr>
                  }
                </table>
              </div>
            </section>
          }
        }
        @case ('prova') {
          <div class="entre mini"><span>Item {{ i() + 1 }} de {{ itens().length }}</span><span aria-label="Tempo">⏱ {{ tempoDe(segundos()) }}</span></div>
          <div class="barra"><i [style.width.%]="((i() + 1) / itens().length) * 100"></i></div>
          <section class="cartao entra item">
            <span class="chip">{{ itens()[i()].fonte }}</span>
            <p class="enunciado">{{ itens()[i()].texto }}</p>
            <div class="botoes">
              <button class="resp" [attr.aria-pressed]="resp()[i()] === 'C'" (click)="marcar('C')">✓ Certo</button>
              <button class="resp" [attr.aria-pressed]="resp()[i()] === 'E'" (click)="marcar('E')">✗ Errado</button>
            </div>
            <div class="linha meio"><button class="p liso" (click)="marcar('B')">Deixar em branco</button></div>
          </section>
          <div class="entre nav">
            <button (click)="i.set(i() - 1)" [disabled]="i() === 0">← Anterior</button>
            <span class="mini suave">{{ marcadas() }} marcadas</span>
            @if (i() < itens().length - 1) {
              <button (click)="i.set(i() + 1)">Próximo →</button>
            } @else {
              <button class="prim" (click)="entregar()">Entregar</button>
            }
          </div>
          <div class="linha meio sair">
            @if (i() < itens().length - 1) { <button class="p liso" (click)="entregar()">Entregar agora</button> }
            <button class="p liso" (click)="sair()">Desistir</button>
          </div>
        }
        @case ('fim') {
          <h1>Resultado</h1>
          <section class="cartao centro">
            <p class="suave">Nota líquida (certas − erradas)</p>
            <div class="nota">{{ nota().certas - nota().erradas }}<small> / {{ itens().length }}</small></div>
            <p>✓ {{ nota().certas }} certas · ✗ {{ nota().erradas }} erradas · {{ nota().brancas }} em branco · ⏱ {{ tempoDe(segundos()) }}</p>
            <div class="linha meio">
              <button class="prim" (click)="fase.set('montar')">Novo simulado</button>
              <a class="botao" routerLink="/questoes">Ver questões</a>
            </div>
          </section>
          <h2 class="sep">Correção</h2>
          <div class="linha">
            <button class="p" [attr.aria-pressed]="soErros()" (click)="soErros.set(!soErros())">Mostrar só o que não acertei</button>
          </div>
          @for (it of itens(); track $index; let n = $index) {
            @if (!soErros() || !acertou(n)) {
              <section class="cartao corr" [class.ok]="acertou(n)" [class.ruim]="!acertou(n) && resp()[n] !== 'B' && resp()[n]">
                <p class="mini suave">{{ n + 1 }}. {{ it.fonte }}</p>
                <p>{{ it.texto }}</p>
                <p class="mini">Sua resposta: <b>{{ rotulo(resp()[n]) }}</b> · Gabarito: <b>{{ it.certo ? 'CERTO' : 'ERRADO' }}</b></p>
                <p class="mini">{{ it.porque }}</p>
                <a class="mini" [routerLink]="['/aula', it.aula]">Rever: {{ curto(it.aula) }}</a>
              </section>
            }
          }
        }
      }
    </div>
  `,
  styles: `
    .sep { margin-top: 18px; }
    .barra { margin: 5px 0 12px; }
    .enunciado { font-size: 1.1rem; line-height: 1.65; margin-top: 12px; }
    .botoes { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .resp { min-height: 54px; font-size: 1.05rem; border-width: 2px; }
    .nav { margin-top: 14px; }
    .sair { margin-top: 18px; }
    .nota { font-size: 3.4rem; font-weight: 850; line-height: 1.1; color: var(--acc); }
    .nota small { font-size: 1.2rem; color: var(--suave); }
    .corr { margin-top: 12px; }
    .corr.ok { border-left: 6px solid var(--ok-linha); }
    .corr.ruim { border-left: 6px solid var(--ruim-linha); }
  `,
})
export class SimuladoPage {
  readonly store = inject(Store);
  readonly nBanca = BANCA.length;
  readonly nTreino = TREINO.length;
  readonly origem = signal<'banca' | 'tudo'>('banca');
  readonly qtd = signal(10);
  readonly fase = signal<'montar' | 'prova' | 'fim'>('montar');
  readonly itens = signal<Item[]>([]);
  readonly resp = signal<Record<number, Marca>>({});
  readonly i = signal(0);
  readonly segundos = signal(0);
  readonly soErros = signal(false);
  readonly tempoDe = relogio;
  private tempo?: ReturnType<typeof setInterval>;

  readonly marcadas = computed(() => Object.values(this.resp()).filter((r) => r !== 'B').length);
  readonly nota = computed(() => {
    let certas = 0;
    let erradas = 0;
    this.itens().forEach((_, n) => {
      const r = this.resp()[n];
      if (r && r !== 'B') this.acertou(n) ? certas++ : erradas++;
    });
    return { certas, erradas, brancas: this.itens().length - certas - erradas };
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.tempo));
  }

  comecar() {
    const base = this.origem() === 'banca' ? BANCA : [...BANCA, ...TREINO];
    const lista = embaralhar(base);
    this.itens.set(this.qtd() ? lista.slice(0, this.qtd()) : lista);
    this.resp.set({});
    this.i.set(0);
    this.segundos.set(0);
    this.soErros.set(false);
    this.fase.set('prova');
    clearInterval(this.tempo);
    this.tempo = setInterval(() => this.segundos.update((s) => s + 1), 1000);
    window.scrollTo({ top: 0 });
  }

  marcar(r: Marca) {
    const n = this.i();
    this.resp.update((x) => ({ ...x, [n]: r }));
    if (n < this.itens().length - 1) setTimeout(() => this.i() === n && this.i.set(n + 1), 220);
  }

  entregar() {
    clearInterval(this.tempo);
    this.itens().forEach((it, n) => {
      const r = this.resp()[n] ?? 'B';
      if (it.id) this.store.responder(it.id, r, this.acertou(n));
    });
    this.fase.set('fim');
    this.store.guardarSimulado({ quando: Date.now(), ...this.nota(), total: this.itens().length, segundos: this.segundos() });
    window.scrollTo({ top: 0 });
  }

  sair() {
    clearInterval(this.tempo);
    this.fase.set('montar');
  }

  acertou(n: number) {
    const r = this.resp()[n];
    return !!r && r !== 'B' && (r === 'C') === this.itens()[n].certo;
  }
  rotulo(r?: Marca) {
    return r === 'C' ? 'CERTO' : r === 'E' ? 'ERRADO' : 'em branco';
  }
  curto(id: string) {
    return AULA.get(id)?.curto;
  }
  data(t: number) {
    return new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  }
}
