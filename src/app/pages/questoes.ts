import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AREAS, AULA, QUESTOES } from '../data';
import { Store } from '../core/store';
import { QuestaoCartao } from '../shared/questao';

type Filtro = 'todas' | 'novas' | 'erradas';

@Component({
  selector: 'page-questoes',
  imports: [RouterLink, QuestaoCartao],
  template: `
    <div class="pagina">
      <h1>Questões comentadas</h1>
      <div class="placar">
        <div><small>Certas</small><b class="ok">{{ stats().certas }}</b></div>
        <div><small>Erradas</small><b class="ruim">{{ stats().erradas }}</b></div>
        <div><small>Em branco</small><b>{{ stats().brancas }}</b></div>
        <div title="No Cebraspe, uma errada anula uma certa"><small>Líquido (C − E)</small><b>{{ stats().certas - stats().erradas }}</b></div>
      </div>

      <div class="linha filtros" role="group" aria-label="Filtrar por situação">
        @for (f of filtros; track f.id) {
          <button class="p" [attr.aria-pressed]="filtro() === f.id" (click)="filtrar(f.id)">{{ f.nome }}</button>
        }
      </div>
      <div class="linha filtros" role="group" aria-label="Filtrar por área">
        <button class="p" [attr.aria-pressed]="!area()" (click)="porArea(null)">Todas as áreas</button>
        @for (a of areas; track a.id) {
          <button class="p" [attr.aria-pressed]="area() === a.id" (click)="porArea(a.id)">{{ a.nome }}</button>
        }
      </div>

      @if (atual(); as q) {
        <div class="numeros" aria-label="Ir para a questão">
          @for (x of lista(); track x; let n = $index) {
            <button [class.on]="n === pos()" [class.c]="situacao(x) === 'c'" [class.e]="situacao(x) === 'e'" [class.b]="situacao(x) === 'b'" (click)="i.set(n)" [attr.aria-label]="'Questão ' + (n + 1)">{{ n + 1 }}</button>
          }
        </div>
        @for (x of [q]; track x) {
          <app-questao [id]="x" />
        }
        <div class="entre nav">
          <button (click)="i.set(pos() - 1)" [disabled]="pos() === 0">← Anterior</button>
          <a class="mini" [routerLink]="['/aula', aulaDe(q).id]">Rever: {{ aulaDe(q).curto }}</a>
          <button class="prim" (click)="i.set(pos() + 1)" [disabled]="pos() >= lista().length - 1">Próxima →</button>
        </div>
      } @else {
        <div class="msg ok"><p><strong>Nada aqui.</strong> {{ filtro() === 'erradas' ? 'Você não tem erros neste filtro.' : 'Você já respondeu tudo neste filtro.' }}</p></div>
      }
      <p class="mini suave rodape">Gabaritos conforme a correção usada neste material. Quando houver o definitivo da banca, ele prevalece.</p>
    </div>
  `,
  styles: `
    .placar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 12px; }
    .placar > div { background: var(--sup); border: 1px solid var(--linha); border-radius: 11px; padding: 6px 4px; text-align: center; }
    .placar small { display: block; color: var(--suave); font-size: 0.72rem; line-height: 1.3; }
    .placar b { font-size: 1.35rem; }
    .placar .ok { color: var(--ok); }
    .placar .ruim { color: var(--ruim); }
    .filtros { margin-bottom: 8px; }
    .numeros { display: flex; flex-wrap: wrap; gap: 5px; margin: 12px 0; }
    .numeros button { min-width: 38px; min-height: 38px; padding: 0; font-size: 0.85rem; border-width: 2px; }
    .numeros .c { background: var(--ok-bg); border-color: var(--ok-linha); }
    .numeros .e { background: var(--ruim-bg); border-color: var(--ruim-linha); }
    .numeros .b { background: var(--sup2); border-style: dashed; }
    .numeros .on { border-color: var(--tinta); font-weight: 850; }
    .nav { margin-top: 14px; }
    .rodape { margin-top: 20px; }
  `,
})
export class QuestoesPage {
  private readonly store = inject(Store);
  readonly areas = AREAS;
  readonly filtros: { id: Filtro; nome: string }[] = [
    { id: 'todas', nome: 'Todas' },
    { id: 'novas', nome: 'Não respondidas' },
    { id: 'erradas', nome: 'Que errei' },
  ];
  readonly filtro = signal<Filtro>('todas');
  readonly area = signal<string | null>(null);
  readonly i = signal(0);
  /** a lista só muda quando o filtro muda, para a questão não sumir ao ser respondida */
  private readonly versao = signal(0);

  readonly lista = computed(() => {
    this.versao();
    const f = this.filtro();
    const a = this.area();
    const respostas = this.fotografia();
    return QUESTOES.filter((q) => !a || AULA.get(q.aula)!.area === a)
      .filter((q) => {
        const r = respostas[q.id];
        if (f === 'novas') return !r;
        if (f === 'erradas') return r && !r.ok && r.r !== 'B';
        return true;
      })
      .map((q) => q.id);
  });
  readonly pos = computed(() => Math.max(0, Math.min(this.i(), this.lista().length - 1)));
  readonly atual = computed(() => this.lista()[this.pos()]);
  readonly stats = computed(() => {
    const r = Object.entries(this.store.estado().respostas)
      .filter(([id]) => QUESTOES.some((q) => q.id === id))
      .map(([, v]) => v);
    return {
      certas: r.filter((x) => x.ok).length,
      erradas: r.filter((x) => !x.ok && x.r !== 'B').length,
      brancas: r.filter((x) => x.r === 'B').length,
    };
  });

  private fotografia() {
    return JSON.parse(JSON.stringify(this.respostasAgora)) as typeof this.respostasAgora;
  }
  private respostasAgora = this.store.estado().respostas;

  filtrar(f: Filtro) {
    this.respostasAgora = this.store.estado().respostas;
    this.filtro.set(f);
    this.versao.update((v) => v + 1);
    this.i.set(0);
  }
  porArea(a: string | null) {
    this.respostasAgora = this.store.estado().respostas;
    this.area.set(a);
    this.versao.update((v) => v + 1);
    this.i.set(0);
  }
  situacao(id: string) {
    const r = this.store.estado().respostas[id];
    return !r ? '' : r.r === 'B' ? 'b' : r.ok ? 'c' : 'e';
  }
  aulaDe(id: string) {
    return AULA.get(QUESTOES.find((q) => q.id === id)!.aula)!;
  }
}
