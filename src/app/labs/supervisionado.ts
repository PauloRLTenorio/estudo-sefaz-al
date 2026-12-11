import { Component, computed, signal } from '@angular/core';
import { num, pct, sorteador } from '../core/util';
import { capturar, noSvg } from './arrasto';

/* ---------- KNN ---------- */
const PONTOS = (() => {
  const r = sorteador(21);
  const nuvem = (cx: number, cy: number, c: number) =>
    Array.from({ length: 14 }, () => ({ x: cx + (r() - 0.5) * 190, y: cy + (r() - 0.5) * 150, c }));
  return [...nuvem(120, 95, 0), ...nuvem(240, 165, 1)];
})();

@Component({
  selector: 'lab-knn',
  template: `
    <div class="controles">
      <span class="mini"><b>K =</b></span>
      @for (n of [1, 3, 5, 9, 15]; track n) {
        <button class="p" [attr.aria-pressed]="k() === n" (click)="k.set(n)">{{ n }}</button>
      }
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 260" role="img" aria-label="Vizinhos mais próximos" (pointerdown)="mover($event, true)">
        @for (v of vizinhos(); track $index) {
          <line [attr.x1]="q().x" [attr.y1]="q().y" [attr.x2]="v.x" [attr.y2]="v.y" stroke="var(--suave)" stroke-width="1.2" stroke-dasharray="4 3" />
        }
        @for (p of pontos; track $index) {
          @if (p.c === 0) {
            <circle [attr.cx]="p.x" [attr.cy]="p.y" r="6" style="fill: var(--g2)" />
          } @else {
            <rect [attr.x]="p.x - 5.5" [attr.y]="p.y - 5.5" width="11" height="11" rx="2" style="fill: var(--g1)" />
          }
        }
        <g class="q" (pointerdown)="pegar($event)" (pointermove)="mover($event)" (pointerup)="arrastando = false" (touchstart)="$event.preventDefault()">
          <circle [attr.cx]="q().x" [attr.cy]="q().y" r="22" fill="transparent" />
          <circle [attr.cx]="q().x" [attr.cy]="q().y" r="12" [style.fill]="classe() === 0 ? 'var(--g2)' : 'var(--g1)'" stroke="var(--tinta)" stroke-width="3" />
          <text [attr.x]="q().x" [attr.y]="q().y + 5" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">?</text>
        </g>
      </svg>
    </div>
    <div class="msg" role="status">
      <p>Entre os <b>{{ k() }}</b> vizinhos: <b style="color:var(--g2)">● {{ k() - quadrados() }} regulares</b> e <b style="color:var(--g1)">■ {{ quadrados() }} suspeitos</b>.
      O novo ponto é classificado como <strong>{{ classe() === 0 ? 'REGULAR' : 'SUSPEITO' }}</strong> (voto da maioria).</p>
    </div>
  `,
  styles: `.q { cursor: grab; }`,
})
export class LabKnn {
  readonly pontos = PONTOS;
  readonly k = signal(3);
  readonly q = signal({ x: 180, y: 130 });
  arrastando = false;

  readonly vizinhos = computed(() => {
    const q = this.q();
    return [...PONTOS].sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y)).slice(0, this.k());
  });
  readonly quadrados = computed(() => this.vizinhos().filter((v) => v.c === 1).length);
  readonly classe = computed(() => (this.quadrados() * 2 > this.k() ? 1 : 0));

  pegar(ev: PointerEvent) {
    ev.stopPropagation();
    capturar(ev);
    this.arrastando = true;
  }

  mover(ev: PointerEvent, clique = false) {
    if (clique ? ev.pointerType !== 'mouse' : !this.arrastando) return;
    const p = noSvg(ev);
    this.q.set({ x: Math.max(12, Math.min(348, p.x)), y: Math.max(12, Math.min(248, p.y)) });
  }
}

/* ---------- floresta x boosting ---------- */
const CASOS = [
  { nome: 'Empresa A', dados: ['faturamento caiu 40%', 'estoque cresceu', 'paga em dia'], votos: [true, true, false, true, false] },
  { nome: 'Empresa B', dados: ['faturamento estável', 'poucas notas canceladas', 'paga em dia'], votos: [false, false, false, true, false] },
  { nome: 'Empresa C', dados: ['muitas notas canceladas', 'atrasos frequentes', 'faturamento subiu'], votos: [true, false, true, true, false] },
];
const PERGUNTAS = ['O faturamento caiu?', 'O estoque cresceu?', 'Há atrasos?', 'Muitas notas canceladas?', 'Mudou de endereço?'];

@Component({
  selector: 'lab-floresta',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="modo() === 'bag'" (click)="modo.set('bag')">Random forest (bagging)</button>
      <button [attr.aria-pressed]="modo() === 'boost'" (click)="modo.set('boost')">Boosting</button>
    </div>

    @if (modo() === 'bag') {
      <div class="controles">
        <span class="mini"><b>Caso:</b></span>
        @for (c of casos; track c.nome) {
          <button class="p" [attr.aria-pressed]="caso() === $index" (click)="caso.set($index)">{{ c.nome }}</button>
        }
      </div>
      <p class="mini suave">{{ atual().dados.join(' · ') }}</p>
      <div class="arvores">
        @for (v of atual().votos; track $index) {
          <div class="arv entra" [class.sim]="v">
            <span aria-hidden="true">🌳</span>
            <small>{{ perguntas[$index] }}</small>
            <b>{{ v ? 'Fiscalizar' : 'Não' }}</b>
          </div>
        }
      </div>
      <div class="msg" [class.aviso]="sim() >= 3" [class.ok]="sim() < 3" role="status">
        <p><strong>Voto majoritário: {{ sim() }} × {{ 5 - sim() }} → {{ sim() >= 3 ? 'FISCALIZAR' : 'não fiscalizar' }}.</strong> As árvores trabalham <b>em paralelo</b>, cada uma treinada numa reamostra com reposição. Nenhuma depende da outra.</p>
      </div>
    } @else {
      <p class="mini">Prever um valor cujo correto é <b>100</b>. Cada árvore nova aprende o <b>erro que sobrou</b>.</p>
      <label class="faixa">Quantidade de árvores em sequência <output>{{ n() }}</output>
        <input type="range" min="1" max="5" [value]="n()" (input)="n.set(+$any($event.target).value)" />
      </label>
      <div class="rola">
        <table>
          <tr><th>Árvore</th><th>O que ela prevê</th><th>Previsão somada</th><th>Erro que sobra</th></tr>
          @for (l of passos(); track l.i) {
            <tr class="novo"><td>{{ l.i }}</td><td>+{{ l.parte }}</td><td>{{ l.soma }}</td><td>{{ 100 - l.soma }}</td></tr>
          }
        </table>
      </div>
      <div class="msg"><p><b>Em sequência:</b> a árvore 2 só existe depois de se conhecer o erro da 1. É assim que o XGBoost funciona, com muitas árvores.</p></div>
    }
  `,
  styles: `
    .arvores { display: grid; grid-template-columns: repeat(auto-fit, minmax(104px, 1fr)); gap: 6px; }
    .arv { border: 2px solid var(--ok-linha); background: var(--ok-bg); border-radius: 11px; padding: 7px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2px; }
    .arv.sim { border-color: var(--aviso-linha); background: var(--aviso-bg); }
    .arv span { font-size: 1.5rem; }
    .arv small { font-size: 0.72rem; line-height: 1.3; min-height: 2.6em; }
  `,
})
export class LabFloresta {
  readonly casos = CASOS;
  readonly perguntas = PERGUNTAS;
  readonly modo = signal<'bag' | 'boost'>('bag');
  readonly caso = signal(0);
  readonly n = signal(1);
  readonly atual = computed(() => CASOS[this.caso()]);
  readonly sim = computed(() => this.atual().votos.filter(Boolean).length);
  readonly passos = computed(() => {
    const partes = [60, 25, 10, 4, 1];
    let soma = 0;
    return partes.slice(0, this.n()).map((parte, i) => ({ i: i + 1, parte, soma: (soma += parte) }));
  });
}

/* ---------- regressão logística ---------- */
@Component({
  selector: 'lab-logistica',
  template: `
    <div class="linha">
      <label class="faixa">Nota de risco do contribuinte (x) <output>{{ x() }}</output>
        <input type="range" min="0" max="10" step="0.5" [value]="x()" (input)="x.set(+$any($event.target).value)" />
      </label>
      <label class="faixa">Limiar de decisão <output>{{ limiarTxt() }}</output>
        <input type="range" min="0.1" max="0.9" step="0.05" [value]="limiar()" (input)="limiar.set(+$any($event.target).value)" />
      </label>
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 210" role="img" aria-label="Curva sigmoide">
        <path d="M34 10V180H350" fill="none" stroke="var(--linha)" stroke-width="2" />
        <text x="28" y="16" text-anchor="end" font-size="11" fill="var(--suave)">1</text>
        <text x="28" y="184" text-anchor="end" font-size="11" fill="var(--suave)">0</text>
        <text x="350" y="198" text-anchor="end" font-size="11" fill="var(--suave)">x →</text>
        <line x1="34" x2="350" [attr.y1]="py(limiar())" [attr.y2]="py(limiar())" stroke="var(--ruim)" stroke-dasharray="6 4" stroke-width="2" />
        <path [attr.d]="curva" fill="none" stroke="var(--acc)" stroke-width="3.5" />
        <line [attr.x1]="px(x())" [attr.x2]="px(x())" y1="180" [attr.y2]="py(p())" stroke="var(--suave)" stroke-dasharray="3 3" />
        <circle [attr.cx]="px(x())" [attr.cy]="py(p())" r="8" [style.fill]="p() >= limiar() ? 'var(--g1)' : 'var(--g2)'" />
      </svg>
    </div>
    <div class="msg" [class.aviso]="p() >= limiar()" [class.ok]="p() < limiar()" role="status">
      <p>Probabilidade = <b>{{ probTxt() }}</b> {{ p() >= limiar() ? '≥' : '<' }} limiar {{ limiarTxt() }} → <strong>classe {{ p() >= limiar() ? '1 (suspeito)' : '0 (regular)' }}</strong>. A saída é uma classe: é classificação.</p>
    </div>
  `,
})
export class LabLogistica {
  readonly x = signal(4);
  readonly limiar = signal(0.5);
  readonly p = computed(() => this.sig(this.x()));
  readonly probTxt = computed(() => pct(this.p()));
  readonly limiarTxt = computed(() => num(this.limiar()));
  readonly curva = 'M' + Array.from({ length: 81 }, (_, i) => `${this.px(i / 8).toFixed(1)} ${this.py(this.sig(i / 8)).toFixed(1)}`).join(' L');

  sig(x: number) {
    return 1 / (1 + Math.exp(-1.1 * (x - 5)));
  }
  px(x: number) {
    return 34 + x * 31.6;
  }
  py(p: number) {
    return 180 - p * 170;
  }
}
