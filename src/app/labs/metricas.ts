import { Component, computed, signal } from '@angular/core';
import { num, pct } from '../core/util';
import { capturar, noSvg } from './arrasto';

/* ---------- matriz de confusão ---------- */
// nota que o modelo deu (0 a 100) e a verdade
const SAUDAVEIS = [3, 8, 12, 17, 21, 26, 31, 37, 44, 52, 61, 70];
const DOENTES = [28, 41, 49, 57, 64, 72, 83, 94];
const CASOS = [...SAUDAVEIS.map((s) => ({ s, doente: false })), ...DOENTES.map((s) => ({ s, doente: true }))];

@Component({
  selector: 'lab-confusao',
  template: `
    <label class="faixa">O modelo diz "doente" a partir da nota <output>{{ corte() }}</output>
      <input type="range" min="0" max="100" [value]="corte()" (input)="corte.set(+$any($event.target).value)" />
    </label>
    <div class="palco">
      <svg viewBox="0 0 360 112" role="img" aria-label="Pacientes por nota do modelo">
        <text x="6" y="26" font-size="11" fill="var(--suave)">saudáveis</text>
        <text x="6" y="76" font-size="11" fill="var(--suave)">doentes</text>
        @for (c of casos; track $index) {
          <circle [attr.cx]="px(c.s)" [attr.cy]="c.doente ? 90 : 40" r="7" [style.fill]="c.doente ? 'var(--g1)' : 'var(--g2)'" [attr.opacity]="(c.s >= corte()) === c.doente ? 1 : 0.35" [attr.stroke]="(c.s >= corte()) === c.doente ? 'none' : 'var(--tinta)'" stroke-width="2" />
        }
        <line [attr.x1]="px(corte()) - 3" [attr.x2]="px(corte()) - 3" y1="6" y2="108" stroke="var(--ruim)" stroke-width="3" />
      </svg>
    </div>
    <p class="mini suave">À direita da linha o modelo diz "doente". Bolinha apagada e contornada = erro.</p>
    <table>
      <tr><th></th><th>É doente</th><th>É saudável</th></tr>
      <tr><th>Disse DOENTE</th><td><b>VP</b>&ngsp;<span class="numero">{{ m().vp }}</span></td><td><b>FP</b>&ngsp;<span class="numero">{{ m().fp }}</span></td></tr>
      <tr><th>Disse SAUDÁVEL</th><td><b>FN</b>&ngsp;<span class="numero">{{ m().fn }}</span></td><td><b>VN</b>&ngsp;<span class="numero">{{ m().vn }}</span></td></tr>
    </table>
    <div class="placar">
      <div><small>Acurácia (VP+VN)/20</small><div class="numero">{{ t().acc }}</div></div>
      <div><small>Precisão VP/(VP+FP)</small><div class="numero">{{ t().pre }}</div></div>
      <div><small>Revocação VP/(VP+FN)</small><div class="numero">{{ t().rev }}</div></div>
      <div><small>F1</small><div class="numero">{{ t().f1 }}</div></div>
    </div>
  `,
})
export class LabConfusao {
  readonly casos = CASOS;
  readonly corte = signal(50);
  readonly m = computed(() => {
    const c = this.corte();
    const vp = DOENTES.filter((s) => s >= c).length;
    const fp = SAUDAVEIS.filter((s) => s >= c).length;
    return { vp, fp, fn: DOENTES.length - vp, vn: SAUDAVEIS.length - fp };
  });
  readonly t = computed(() => {
    const { vp, fp, fn, vn } = this.m();
    const p = vp + fp ? vp / (vp + fp) : null;
    const r = vp / (vp + fn);
    return {
      acc: pct((vp + vn) / CASOS.length),
      pre: p === null ? '—' : pct(p),
      rev: pct(r),
      f1: p === null || p + r === 0 ? '—' : pct((2 * p * r) / (p + r)),
    };
  });
  px(s: number) {
    return 68 + s * 2.84;
  }
}

/* ---------- regressão: a reta e os erros ---------- */
const DADOS = [
  { x: 1, y: 2.6 }, { x: 2, y: 2.9 }, { x: 3, y: 4.8 }, { x: 4, y: 4.6 },
  { x: 5, y: 6.4 }, { x: 6, y: 6.1 }, { x: 7, y: 8.3 }, { x: 8, y: 8.5 },
];

@Component({
  selector: 'lab-regressao',
  template: `
    <div class="linha">
      <label class="faixa">Inclinação <output>{{ incTxt() }}</output>
        <input type="range" min="-0.5" max="1.8" step="0.05" [value]="inc()" (input)="inc.set(+$any($event.target).value)" />
      </label>
      <label class="faixa">Altura <output>{{ altTxt() }}</output>
        <input type="range" min="-1" max="7" step="0.1" [value]="alt()" (input)="alt.set(+$any($event.target).value)" />
      </label>
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 230" role="img" aria-label="Reta de regressão e erros">
        <path d="M30 8V205H352" fill="none" stroke="var(--linha)" stroke-width="2" />
        @for (d of dados(); track $index) {
          <line [attr.x1]="px(d.x)" [attr.x2]="px(d.x)" [attr.y1]="py(d.y)" [attr.y2]="py(prev(d.x))" stroke="var(--ruim)" stroke-width="2.5" />
        }
        <line [attr.x1]="px(0.3)" [attr.y1]="py(prev(0.3))" [attr.x2]="px(8.7)" [attr.y2]="py(prev(8.7))" stroke="var(--acc)" stroke-width="3.5" />
        @for (d of dados(); track $index; let i = $index) {
          <g class="pt" (pointerdown)="pegar($event, i)" (pointermove)="mover($event, i)" (pointerup)="sel = -1" (touchstart)="$event.preventDefault()">
            <circle [attr.cx]="px(d.x)" [attr.cy]="py(d.y)" r="16" fill="transparent" />
            <circle [attr.cx]="px(d.x)" [attr.cy]="py(d.y)" r="6.5" style="fill: var(--g5)" />
          </g>
        }
      </svg>
    </div>
    <div class="placar">
      <div><small>MAE (erro absoluto médio)</small><div class="numero">{{ m().mae }}</div></div>
      <div><small>MSE (erro² médio)</small><div class="numero">{{ m().mse }}</div></div>
      <div><small>RMSE (raiz do MSE)</small><div class="numero">{{ m().rmse }}</div></div>
      <div><small>R²</small><div class="numero">{{ m().r2 }}</div></div>
    </div>
    <div class="controles">
      <button class="p prim" (click)="melhor()">Achar a melhor reta</button>
      <button class="p" (click)="outlier()">Criar um ponto fora da curva</button>
      <button class="p liso" (click)="reset()">↺ Recomeçar</button>
    </div>
    <p class="mini suave">Arraste um ponto para cima ou para baixo e veja qual métrica sente mais.</p>
  `,
  styles: `.pt { cursor: ns-resize; }`,
})
export class LabRegressao {
  readonly dados = signal(DADOS);
  readonly inc = signal(0.4);
  readonly alt = signal(4);
  readonly incTxt = computed(() => num(this.inc()));
  readonly altTxt = computed(() => num(this.alt()));
  sel = -1;

  readonly m = computed(() => {
    const d = this.dados();
    const erros = d.map((p) => p.y - this.prev(p.x));
    const media = d.reduce((s, p) => s + p.y, 0) / d.length;
    const sqe = erros.reduce((s, e) => s + e * e, 0);
    const sqt = d.reduce((s, p) => s + (p.y - media) ** 2, 0);
    return {
      mae: num(erros.reduce((s, e) => s + Math.abs(e), 0) / d.length),
      mse: num(sqe / d.length),
      rmse: num(Math.sqrt(sqe / d.length)),
      r2: num(1 - sqe / sqt),
    };
  });

  prev(x: number) {
    return this.alt() + this.inc() * x;
  }
  px(x: number) {
    return 30 + x * 36;
  }
  py(y: number) {
    return 205 - y * 17.5;
  }
  melhor() {
    const d = this.dados();
    const mx = d.reduce((s, p) => s + p.x, 0) / d.length;
    const my = d.reduce((s, p) => s + p.y, 0) / d.length;
    const b = d.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0) / d.reduce((s, p) => s + (p.x - mx) ** 2, 0);
    this.inc.set(b);
    this.alt.set(my - b * mx);
  }
  outlier() {
    this.dados.update((d) => d.map((p, i) => (i === 6 ? { x: p.x, y: 1 } : p)));
  }
  reset() {
    this.dados.set(DADOS);
    this.inc.set(0.4);
    this.alt.set(4);
  }
  pegar(ev: PointerEvent, i: number) {
    capturar(ev);
    this.sel = i;
  }
  mover(ev: PointerEvent, i: number) {
    if (this.sel !== i) return;
    const y = Math.max(0, Math.min(11, (205 - noSvg(ev).y) / 17.5));
    this.dados.update((d) => d.map((p, j) => (j === i ? { x: p.x, y } : p)));
  }
}

/* ---------- escalas ---------- */
const mediana = (v: number[]) => quantil(v, 0.5);
function quantil(v: number[], q: number) {
  const o = [...v].sort((a, b) => a - b);
  const p = (o.length - 1) * q;
  const i = Math.floor(p);
  return o[i] + (o[Math.min(i + 1, o.length - 1)] - o[i]) * (p - i);
}

@Component({
  selector: 'lab-escala',
  styles: `.num td { font-variant-numeric: tabular-nums; padding-top: 4px; padding-bottom: 4px; }`,
  template: `
    <label class="faixa">Último valor da lista (puxe para criar um outlier) <output>{{ ultimo() }}</output>
      <input type="range" min="30" max="400" step="5" [value]="ultimo()" (input)="ultimo.set(+$any($event.target).value)" />
    </label>
    <table class="num">
      <tr><th>Valor</th><th>Min-max</th><th>Z-score</th><th>Robusto</th></tr>
      @for (v of valores(); track $index; let n = $index) {
        <tr [class.sel]="$last"><td><b>{{ v }}</b></td><td>{{ f(minmax()[n]) }}</td><td>{{ f(z()[n]) }}</td><td>{{ f(robusto()[n]) }}</td></tr>
      }
    </table>
    <div class="palco">
      <p class="mini" style="margin:0 0 4px"><b>Onde ficam os 5 valores "normais" em cada escala</b> (o outlier é o ▲)</p>
      @for (e of escalas(); track e.nome) {
        <svg viewBox="0 0 360 34" role="img" [attr.aria-label]="e.nome">
          <text x="0" y="21" font-size="11" fill="var(--suave)">{{ e.nome }}</text>
          <line x1="66" x2="352" y1="17" y2="17" stroke="var(--linha)" stroke-width="3" />
          @for (x of e.xs; track $index) {
            @if ($last) {
              <path [attr.d]="'M' + x + ' 8 l7 14 h-14 z'" style="fill: var(--g1)" />
            } @else {
              <circle [attr.cx]="x" cy="17" r="5" style="fill: var(--g5)" opacity="0.85" />
            }
          }
        </svg>
      }
    </div>
    <div class="msg" [class.aviso]="ultimo() > 80" role="status">
      <p>{{ ultimo() > 80 ? 'Com o outlier, o min-max espreme os valores normais perto do 0. O z-score também sofre. A escala robusta (mediana e quartis) mantém os valores normais separados.' : 'Sem outlier, as três escalas preservam bem a distância entre os valores.' }}</p>
    </div>
  `,
})
export class LabEscala {
  readonly ultimo = signal(30);
  readonly valores = computed(() => [10, 15, 20, 22, 27, this.ultimo()]);
  readonly minmax = computed(() => {
    const v = this.valores();
    const a = Math.min(...v);
    const b = Math.max(...v);
    return v.map((x) => (x - a) / (b - a));
  });
  readonly z = computed(() => {
    const v = this.valores();
    const m = v.reduce((s, x) => s + x, 0) / v.length;
    const dp = Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / v.length);
    return v.map((x) => (x - m) / dp);
  });
  readonly robusto = computed(() => {
    const v = this.valores();
    const med = mediana(v);
    const iqr = quantil(v, 0.75) - quantil(v, 0.25);
    return v.map((x) => (x - med) / iqr);
  });
  /** cada linha usa a própria janela fixa, para mostrar o espremimento */
  readonly escalas = computed(() => {
    const pos = (v: number[], a: number, b: number) => v.map((x) => 72 + (Math.max(a, Math.min(b, x)) - a) / (b - a) * 274);
    return [
      { nome: 'Min-max', xs: pos(this.minmax(), 0, 1) },
      { nome: 'Z-score', xs: pos(this.z(), -1.8, 2.4) },
      { nome: 'Robusto', xs: pos(this.robusto(), -1.2, 2.4) },
    ];
  });
  f(v: number) {
    return num(v);
  }
}

/* ---------- discretização ---------- */
const IDADES = [18, 19, 21, 22, 24, 25, 27, 31, 36, 44, 58, 70];

@Component({
  selector: 'lab-discretizacao',
  template: `
    <div class="controles">
      <button class="p" [attr.aria-pressed]="modo() === 'largura'" (click)="modo.set('largura')">Largura fixa</button>
      <button class="p" [attr.aria-pressed]="modo() === 'freq'" (click)="modo.set('freq')">Frequência fixa</button>
      <span class="mini"><b>Faixas:</b></span>
      @for (n of [2, 3, 4]; track n) {
        <button class="p" [attr.aria-pressed]="n === faixas()" (click)="faixas.set(n)">{{ n }}</button>
      }
    </div>
    <p class="mini suave">Idades: {{ idades }}</p>
    <div class="duas">
      @for (g of grupos(); track g.letra) {
        <div class="msg entra">
          <p><strong>Faixa {{ g.letra }}</strong> · {{ g.rotulo }}</p>
          <p class="mini">{{ g.itens.join(', ') || 'nenhuma' }}</p>
          <p class="mini suave">{{ g.itens.length }} pessoas · ponto médio {{ g.meio }}</p>
        </div>
      }
    </div>
  `,
})
export class LabDiscretizacao {
  readonly idades = IDADES.join(', ');
  readonly modo = signal<'largura' | 'freq'>('largura');
  readonly faixas = signal(3);
  readonly grupos = computed(() => {
    const n = this.faixas();
    const min = IDADES[0];
    const max = IDADES[IDADES.length - 1];
    return Array.from({ length: n }, (_, i) => {
      let itens: number[];
      let a: number;
      let b: number;
      if (this.modo() === 'largura') {
        const l = (max - min) / n;
        a = min + i * l;
        b = min + (i + 1) * l;
        itens = IDADES.filter((x) => x >= a && (i === n - 1 ? x <= b : x < b));
      } else {
        const t = IDADES.length / n;
        itens = IDADES.slice(Math.round(i * t), Math.round((i + 1) * t));
        a = itens[0];
        b = itens[itens.length - 1];
      }
      return { letra: 'ABCD'[i], itens, rotulo: `${num(a, 0)} a ${num(b, 0)} anos`, meio: num((a + b) / 2, 1) };
    });
  });
}
