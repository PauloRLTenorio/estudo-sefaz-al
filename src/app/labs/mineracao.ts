import { Component, computed, signal } from '@angular/core';
import { num, pct } from '../core/util';

const ITENS = ['🍞 pão', '🧈 manteiga', '☕ café', '🥛 leite'];
// 10 compras: 7 com pão; das 7, 4 com manteiga
const CESTAS: number[][] = [
  [0, 1, 2], [0, 1], [0, 1, 3], [0, 1, 2], [0, 2], [0, 3], [0, 2, 3], [1, 3], [2, 3], [3],
];

@Component({
  selector: 'lab-associacao',
  template: `
    <div class="controles">
      <span><b>Quem comprou</b></span>
      @for (it of itens; track it) {
        <button class="p" [attr.aria-pressed]="a() === $index" (click)="escolherA($index)">{{ it }}</button>
      }
    </div>
    <div class="controles">
      <span><b>também levou</b></span>
      @for (it of itens; track it) {
        <button class="p" [attr.aria-pressed]="b() === $index" [disabled]="a() === $index" (click)="b.set($index)">{{ it }}</button>
      }
    </div>
    <div class="cestas">
      @for (c of cestas; track $index) {
        <div class="cesta" [class.a]="c.includes(a())" [class.ab]="c.includes(a()) && c.includes(b())">
          <small>compra {{ $index + 1 }}</small>
          <span>@for (i of c; track i) { {{ itens[i].split(' ')[0] }} }</span>
        </div>
      }
    </div>
    <p class="mini suave">Contorno: tem o 1º item. Pintada: tem os dois.</p>
    <div class="placar">
      <div><small>Suporte de {{ nome(a()) }}</small><div class="numero">{{ nA() }}/10</div></div>
      <div><small>Suporte da regra {{ nome(a()) }} → {{ nome(b()) }}</small><div class="numero">{{ nAB() }}/10</div></div>
      <div><small>Confiança da regra</small><div class="numero">{{ nAB() }}/{{ nA() }} = {{ conf() }}</div></div>
      <div><small>Lift (reforço)</small><div class="numero">{{ lift() }}</div></div>
    </div>
    <div class="msg" role="status">
      <p>Das <b>{{ nA() }}</b> compras com {{ nome(a()) }}, <b>{{ nAB() }}</b> tinham {{ nome(b()) }}. O suporte olha para as 10 compras; a confiança olha <b>só</b> para as que têm {{ nome(a()) }}.</p>
    </div>
  `,
  styles: `
    .cestas { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
    .cesta { border: 2px solid var(--linha); border-radius: 10px; padding: 4px; text-align: center; min-height: 58px; background: var(--sup2); transition: 0.2s; }
    .cesta small { display: block; font-size: 0.66rem; color: var(--suave); }
    .cesta.a { border-color: var(--acc); }
    .cesta.ab { background: var(--prim-fraco); border-width: 3px; }
  `,
})
export class LabAssociacao {
  readonly itens = ITENS;
  readonly cestas = CESTAS;
  readonly a = signal(0);
  readonly b = signal(1);
  readonly nA = computed(() => CESTAS.filter((c) => c.includes(this.a())).length);
  readonly nB = computed(() => CESTAS.filter((c) => c.includes(this.b())).length);
  readonly nAB = computed(() => CESTAS.filter((c) => c.includes(this.a()) && c.includes(this.b())).length);
  readonly conf = computed(() => pct(this.nAB() / this.nA()));
  readonly lift = computed(() => num(this.nAB() / this.nA() / (this.nB() / 10), 2));

  nome(i: number) {
    return ITENS[i].split(' ')[1];
  }
  escolherA(i: number) {
    this.a.set(i);
    if (this.b() === i) this.b.set((i + 1) % ITENS.length);
  }
}

const FASES = [
  { n: 'Entendimento do negócio', c: 'Negócio', d: 'Qual é o problema? O que a organização quer decidir? Ex.: reduzir a sonegação em um setor.' },
  { n: 'Entendimento dos dados', c: 'Dados', d: 'Que dados existem, o que significam e que qualidade têm?' },
  { n: 'Preparação dos dados', c: 'Preparação', d: 'Limpar, tratar ausentes e outliers, escalar, codificar, discretizar. Vem ANTES da modelagem.' },
  { n: 'Modelagem', c: 'Modelagem', d: 'Escolher o algoritmo, treinar e olhar as primeiras métricas.' },
  { n: 'Avaliação (validação)', c: 'Avaliação', d: 'O modelo resolve o problema do negócio? Se não, volta-se à etapa que causou a falha.' },
  { n: 'Implantação (deploy)', c: 'Implantação', d: 'Colocar em produção, onde o modelo recebe dados novos.' },
];

@Component({
  selector: 'lab-crispdm',
  template: `
    <div class="palco">
      <svg viewBox="0 0 360 330" role="group" aria-label="Ciclo CRISP-DM">
        <circle cx="180" cy="165" r="118" fill="none" stroke="var(--linha)" stroke-width="10" />
        @for (s of setas; track $index) {
          <path d="M-5 -7 L6 0 L-5 7 z" [attr.transform]="s" style="fill: var(--acc)" />
        }
        <text x="180" y="160" text-anchor="middle" font-size="26">🗄️</text>
        <text x="180" y="188" text-anchor="middle" font-size="15" font-weight="700" fill="var(--tinta)">DADOS</text>
        @for (p of pos; track $index) {
          <g class="no" tabindex="0" role="button" [attr.aria-label]="fases[$index].n" (click)="i.set($index)" (keydown.enter)="i.set($index)">
            <rect [attr.x]="p.x - 54" [attr.y]="p.y - 21" width="108" height="42" rx="12" [attr.fill]="i() === $index ? 'var(--acc)' : 'var(--sup)'" stroke="var(--acc)" stroke-width="2" />
            <text [attr.x]="p.x" [attr.y]="p.y - 3" text-anchor="middle" font-size="10" [attr.fill]="i() === $index ? 'var(--prim-ink)' : 'var(--suave)'">{{ $index + 1 }}</text>
            <text [attr.x]="p.x" [attr.y]="p.y + 12" text-anchor="middle" font-size="13" font-weight="700" [attr.fill]="i() === $index ? 'var(--prim-ink)' : 'var(--tinta)'">{{ fases[$index].c }}</text>
          </g>
        }
      </svg>
    </div>
    <div class="msg entra" role="status"><p><strong>{{ i() + 1 }}. {{ fases[i()].n }}.</strong> {{ fases[i()].d }}</p></div>
    <div class="controles">
      <button class="p prim" (click)="i.set((i() + 1) % 6)">Próxima etapa →</button>
      <button class="p" (click)="falhou()">⚠ A avaliação reprovou</button>
    </div>
    @if (volta()) {
      <div class="msg aviso entra"><p>{{ volta() }}</p></div>
    }
  `,
  styles: `.no { cursor: pointer; } .no:focus-visible rect { stroke: #f0a81c; stroke-width: 4; }`,
})
export class LabCrisp {
  readonly fases = FASES;
  readonly i = signal(0);
  readonly volta = signal('');
  private k = 0;
  readonly pos = FASES.map((_, i) => {
    const a = ((-90 + i * 60) * Math.PI) / 180;
    return { x: 180 + 122 * Math.cos(a), y: 165 + 132 * Math.sin(a) };
  });

  /** pontas de seta no meio de cada trecho do ciclo (sentido horário) */
  readonly setas = FASES.map((_, i) => {
    const g = -60 + i * 60;
    const a = (g * Math.PI) / 180;
    return `translate(${180 + 118 * Math.cos(a)} ${165 + 118 * Math.sin(a)}) rotate(${g + 90})`;
  });

  falhou() {
    const casos = [
      { i: 2, t: 'Voltamos à preparação: havia dados mal tratados. Não precisa recomeçar tudo.' },
      { i: 0, t: 'Voltamos ao entendimento do negócio: o modelo respondia à pergunta errada.' },
      { i: 3, t: 'Voltamos à modelagem: outro algoritmo ou outros parâmetros.' },
      { i: 1, t: 'Voltamos ao entendimento dos dados: um campo não significava o que se pensava.' },
    ];
    const c = casos[this.k++ % casos.length];
    this.i.set(c.i);
    this.volta.set(c.t + ' É por isso que o CRISP-DM é cíclico e iterativo.');
  }
}
