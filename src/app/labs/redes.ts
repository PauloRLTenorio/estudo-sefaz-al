import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { num, pct, sorteador } from '../core/util';

type Ativ = 'degrau' | 'relu' | 'sigmoide';
function ativar(f: Ativ, x: number, limiar = 0.6) {
  if (f === 'degrau') return x >= limiar ? 1 : 0;
  if (f === 'relu') return Math.max(0, x);
  return 1 / (1 + Math.exp(-x));
}

/* ---------- um neurônio ---------- */
@Component({
  selector: 'lab-neuronio',
  template: `
    <div class="duas">
      <div>
        <label class="faixa">Entrada x₁ (área do imóvel) <output>{{ f(x1()) }}</output>
          <input type="range" min="0" max="2" step="0.1" [value]="x1()" (input)="x1.set(+$any($event.target).value)" />
        </label>
        <label class="faixa">Entrada x₂ (quartos) <output>{{ f(x2()) }}</output>
          <input type="range" min="0" max="2" step="0.1" [value]="x2()" (input)="x2.set(+$any($event.target).value)" />
        </label>
      </div>
      <div>
        <label class="faixa">Peso w₁ <output>{{ f(w1()) }}</output>
          <input type="range" min="-2" max="2" step="0.1" [value]="w1()" (input)="w1.set(+$any($event.target).value)" />
        </label>
        <label class="faixa">Peso w₂ <output>{{ f(w2()) }}</output>
          <input type="range" min="-2" max="2" step="0.1" [value]="w2()" (input)="w2.set(+$any($event.target).value)" />
        </label>
        <label class="faixa">Viés (bias) b <output>{{ f(b()) }}</output>
          <input type="range" min="-3" max="3" step="0.1" [value]="b()" (input)="b.set(+$any($event.target).value)" />
        </label>
      </div>
    </div>
    <div class="controles">
      <span class="mini"><b>Ativação:</b></span>
      <button class="p" [attr.aria-pressed]="at() === 'degrau'" (click)="at.set('degrau')">Degrau (limiar 0,6)</button>
      <button class="p" [attr.aria-pressed]="at() === 'relu'" (click)="at.set('relu')">ReLU</button>
      <button class="p" [attr.aria-pressed]="at() === 'sigmoide'" (click)="at.set('sigmoide')">Sigmoide</button>
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 180" role="img" aria-label="Diagrama de um neurônio">
        <line x1="52" y1="45" x2="168" y2="90" [attr.stroke]="w1() < 0 ? 'var(--g1)' : 'var(--g2)'" [attr.stroke-width]="1 + abs(w1()) * 4" />
        <line x1="52" y1="135" x2="168" y2="90" [attr.stroke]="w2() < 0 ? 'var(--g1)' : 'var(--g2)'" [attr.stroke-width]="1 + abs(w2()) * 4" />
        <line x1="222" y1="90" x2="300" y2="90" stroke="var(--acc)" [attr.stroke-width]="1.5 + min(abs(y()), 3) * 2" />
        <circle cx="34" cy="45" r="24" fill="var(--sup)" stroke="var(--acc)" stroke-width="2.5" />
        <circle cx="34" cy="135" r="24" fill="var(--sup)" stroke="var(--acc)" stroke-width="2.5" />
        <text x="34" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="var(--tinta)">{{ f(x1()) }}</text>
        <text x="34" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--tinta)">{{ f(x2()) }}</text>
        <text x="108" y="52" text-anchor="middle" font-size="12" fill="var(--suave)">× {{ f(w1()) }}</text>
        <text x="108" y="136" text-anchor="middle" font-size="12" fill="var(--suave)">× {{ f(w2()) }}</text>
        <circle cx="196" cy="90" r="30" fill="var(--prim-fraco)" stroke="var(--acc)" stroke-width="2.5" />
        <text x="196" y="86" text-anchor="middle" font-size="11" fill="var(--suave)">soma</text>
        <text x="196" y="103" text-anchor="middle" font-size="15" font-weight="800" fill="var(--tinta)">{{ f(soma()) }}</text>
        <text x="196" y="140" text-anchor="middle" font-size="12" fill="var(--suave)">viés {{ f(b()) }}</text>
        <circle cx="326" cy="90" r="27" [attr.fill]="y() > 0 ? 'var(--ok-bg)' : 'var(--sup)'" stroke="var(--acc)" stroke-width="2.5" />
        <text x="326" y="95" text-anchor="middle" font-size="15" font-weight="800" fill="var(--tinta)">{{ f(y()) }}</text>
        <text x="261" y="78" text-anchor="middle" font-size="11" fill="var(--suave)">ativação</text>
      </svg>
    </div>
    <div class="msg" [class.ok]="y() > 0" role="status">
      <p><code>soma = {{ f(x1()) }}×{{ f(w1()) }} + {{ f(x2()) }}×{{ f(w2()) }} + ({{ f(b()) }}) = {{ f(soma()) }}</code></p>
      <p>Saída = <strong>{{ f(y()) }}</strong>: {{ y() === 0 ? 'neurônio DESLIGADO.' : 'neurônio ativado.' }}</p>
    </div>
  `,
})
export class LabNeuronio {
  readonly x1 = signal(1);
  readonly x2 = signal(0.5);
  readonly w1 = signal(0.4);
  readonly w2 = signal(0.2);
  readonly b = signal(-0.2);
  readonly at = signal<Ativ>('degrau');
  readonly soma = computed(() => this.x1() * this.w1() + this.x2() * this.w2() + this.b());
  readonly y = computed(() => ativar(this.at(), this.soma() + 1e-9));
  readonly abs = Math.abs;
  readonly min = Math.min;
  f(v: number) {
    return num(v);
  }
}

/* ---------- funções de ativação ---------- */
@Component({
  selector: 'lab-ativacao',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="fn() === 'degrau'" (click)="fn.set('degrau')">Degrau</button>
      <button [attr.aria-pressed]="fn() === 'relu'" (click)="fn.set('relu')">ReLU</button>
      <button [attr.aria-pressed]="fn() === 'sigmoide'" (click)="fn.set('sigmoide')">Sigmoide</button>
    </div>
    <label class="faixa">Entrada do neurônio (soma ponderada) <output>{{ f(x()) }}</output>
      <input type="range" min="-4" max="4" step="0.1" [value]="x()" (input)="x.set(+$any($event.target).value)" />
    </label>
    <div class="palco">
      <svg viewBox="0 0 360 200" role="img" aria-label="Gráfico da função de ativação">
        <line x1="10" x2="350" y1="160" y2="160" stroke="var(--linha)" stroke-width="2" />
        <line x1="180" x2="180" y1="8" y2="192" stroke="var(--linha)" stroke-width="2" />
        <text x="186" y="128" font-size="11" fill="var(--suave)">1</text>
        <line x1="176" x2="184" y1="125" y2="125" stroke="var(--suave)" />
        <path [attr.d]="curva()" fill="none" stroke="var(--acc)" stroke-width="3.5" />
        <circle [attr.cx]="px(x())" [attr.cy]="py(y())" r="8" style="fill: var(--g1)" />
        <text x="348" y="176" text-anchor="end" font-size="11" fill="var(--suave)">entrada</text>
        <text x="174" y="18" text-anchor="end" font-size="11" fill="var(--suave)">saída</text>
      </svg>
    </div>
    <div class="msg" role="status">
      <p>Entrada <b>{{ f(x()) }}</b> → saída <strong>{{ f(y()) }}</strong></p>
      <p class="mini">{{ explica() }}</p>
    </div>
  `,
})
export class LabAtivacao {
  readonly fn = signal<Ativ>('degrau');
  readonly x = signal(0);
  readonly y = computed(() => ativar(this.fn(), this.x()));
  readonly curva = computed(() => {
    const f = this.fn();
    return Array.from({ length: 161 }, (_, i) => {
      const x = -4 + i * 0.05;
      return `${i ? 'L' : 'M'}${this.px(x).toFixed(1)} ${this.py(ativar(f, x)).toFixed(1)}`;
    }).join('');
  });
  readonly explica = computed(() =>
    ({
      degrau: 'Tudo ou nada: abaixo do limiar (0,6) a saída é 0; a partir dele é 1, não importa quanto.',
      relu: 'máx(0, x): negativo vira 0 (neurônio desligado); positivo passa exatamente como é.',
      sigmoide: 'Curva em S: qualquer entrada vira um número entre 0 e 1.',
    })[this.fn()],
  );
  px(x: number) {
    return 180 + x * 42;
  }
  py(y: number) {
    return 160 - y * 35;
  }
  f(v: number) {
    return num(v);
  }
}

/* ---------- camada de saída ---------- */
@Component({
  selector: 'lab-saida',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="modo() === 'sig'" (click)="modo.set('sig')">Sigmoide</button>
      <button [attr.aria-pressed]="modo() === 'soft'" (click)="modo.set('soft')">Softmax</button>
      <button [attr.aria-pressed]="modo() === 'lin'" (click)="modo.set('lin')">Linear</button>
    </div>

    @if (modo() === 'soft') {
      @for (c of classes; track c; let i = $index) {
        <label class="faixa">Pontuação bruta: {{ c }} <output>{{ f(z()[i]) }}</output>
          <input type="range" min="-3" max="3" step="0.1" [value]="z()[i]" (input)="mudar(i, +$any($event.target).value)" />
        </label>
      }
      @for (p of probs(); track $index) {
        <div class="barraP"><span>{{ classes[$index] }}</span><div class="barra"><i [style.width.%]="p * 100"></i></div><b>{{ pc(p) }}</b></div>
      }
      <div class="msg"><p><strong>Softmax → multiclasse.</strong> As probabilidades somam 100%: subir uma derruba as outras. Vence <b>{{ classes[vence()] }}</b>.</p></div>
    } @else {
      <label class="faixa">Valor que chega à saída <output>{{ f(v()) }}</output>
        <input type="range" min="-6" max="6" step="0.1" [value]="v()" (input)="v.set(+$any($event.target).value)" />
      </label>
      @if (modo() === 'sig') {
        <div class="barraP"><span>Classe 1</span><div class="barra"><i [style.width.%]="sig() * 100"></i></div><b>{{ pc(sig()) }}</b></div>
        <div class="msg"><p><strong>Sigmoide → binária.</strong> Um número de 0 a 1. Com limiar 0,5: <b>classe {{ sig() >= 0.5 ? 1 : 0 }}</b>.</p></div>
      } @else {
        <div class="msg"><p><strong>Linear → regressão.</strong> A saída é o próprio número: <span class="numero">{{ f(v()) }}</span> (poderia ser o preço do imóvel).</p></div>
      }
    }
  `,
  styles: `
    .barraP { display: grid; grid-template-columns: 84px 1fr 52px; gap: 8px; align-items: center; margin: 6px 0; font-size: 0.9rem; }
    .barraP .barra { height: 14px; }
    .barraP b { text-align: right; font-variant-numeric: tabular-nums; }
  `,
})
export class LabSaida {
  readonly classes = ['Casa', 'Apartamento', 'Terreno'];
  readonly modo = signal<'sig' | 'soft' | 'lin'>('sig');
  readonly v = signal(-0.4);
  readonly z = signal([0.2, 1, 1]);
  readonly sig = computed(() => 1 / (1 + Math.exp(-this.v())));
  readonly probs = computed(() => {
    const e = this.z().map(Math.exp);
    const s = e.reduce((a, b) => a + b, 0);
    return e.map((x) => x / s);
  });
  readonly vence = computed(() => this.probs().indexOf(Math.max(...this.probs())));
  mudar(i: number, v: number) {
    this.z.update((z) => z.map((x, j) => (j === i ? v : x)));
  }
  f(v: number) {
    return num(v);
  }
  pc(v: number) {
    return pct(v, 1);
  }
}

/* ---------- difusão ---------- */
const DESENHO = [
  '............',
  '.....##.....',
  '....####....',
  '...######...',
  '..########..',
  '.##########.',
  '..#oooooo#..',
  '..#o==oo=#..',
  '..#o==oo=#..',
  '..#o==ooo#..',
  '..#o==ooo#..',
  '............',
];
const COR: Record<string, [number, number, number]> = {
  '.': [190, 222, 245],
  '#': [196, 68, 52],
  o: [243, 214, 150],
  '=': [110, 76, 150],
};
const PIXELS = DESENHO.flatMap((l, y) => [...l.padEnd(12, '.').slice(0, 12)].map((c, x) => ({ x, y, cor: COR[c] })));
const RUIDO = (() => {
  const r = sorteador(99);
  return PIXELS.map(() => [r() * 255, r() * 255, r() * 255]);
})();

@Component({
  selector: 'lab-difusao',
  template: `
    <label class="faixa">Quantidade de ruído <output>{{ ruido() }}%</output>
      <input type="range" min="0" max="100" [value]="ruido()" (input)="ajustar(+$any($event.target).value)" />
    </label>
    <div class="palco" style="max-width:280px;margin:0 auto">
      <svg viewBox="0 0 120 120" role="img" aria-label="Imagem com ruído" shape-rendering="crispEdges">
        @for (p of pixels(); track $index) {
          <rect [attr.x]="p.x * 10" [attr.y]="p.y * 10" width="10.2" height="10.2" [attr.fill]="p.fill" />
        }
      </svg>
    </div>
    <div class="controles linha meio">
      <button class="p" (click)="animar(100)">Treino: adicionar ruído</button>
      <button class="p prim" (click)="gerar()">Gerar: partir do ruído e limpar</button>
    </div>
    <div class="msg" role="status"><p>{{ fala() }}</p></div>
  `,
})
export class LabDifusao {
  readonly ruido = signal(0);
  private tempo?: ReturnType<typeof setInterval>;
  readonly pixels = computed(() => {
    const t = this.ruido() / 100;
    return PIXELS.map((p, i) => ({
      x: p.x,
      y: p.y,
      fill: `rgb(${p.cor.map((c, k) => Math.round(c * (1 - t) + RUIDO[i][k] * t)).join(',')})`,
    }));
  });
  readonly fala = computed(() =>
    this.ruido() === 0
      ? 'Imagem limpa. No treinamento, o modelo vê imagens recebendo ruído aos poucos.'
      : this.ruido() === 100
        ? 'Só ruído. É daqui que a geração começa.'
        : 'O modelo aprendeu, passo a passo, a estimar e retirar o ruído.',
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.tempo));
  }
  ajustar(v: number) {
    clearInterval(this.tempo);
    this.ruido.set(v);
  }
  animar(alvo: number) {
    clearInterval(this.tempo);
    this.tempo = setInterval(() => {
      const r = this.ruido();
      const n = alvo > r ? Math.min(alvo, r + 5) : Math.max(alvo, r - 5);
      this.ruido.set(n);
      if (n === alvo) clearInterval(this.tempo);
    }, 90);
  }
  gerar() {
    this.ruido.set(100);
    this.animar(0);
  }
}

/* ---------- atenção ---------- */
const FRASE = ['O', 'auditor', 'multou', 'a', 'empresa', 'porque', 'ela', 'atrasou', 'o', 'imposto'];
type Mapa = Record<number, Record<number, number>>;
const CABECAS: { nome: string; mapa: Mapa }[] = [
  { nome: 'Cabeça 1', mapa: { 6: { 4: 0.78, 1: 0.08 }, 2: { 1: 0.55, 4: 0.35 }, 7: { 6: 0.5, 4: 0.34 }, 9: { 8: 0.4, 7: 0.45 }, 1: { 0: 0.5, 2: 0.4 }, 4: { 3: 0.45, 2: 0.3, 6: 0.2 } } },
  { nome: 'Cabeça 2', mapa: { 6: { 7: 0.7, 5: 0.18 }, 2: { 5: 0.5, 7: 0.34 }, 7: { 9: 0.72, 5: 0.14 }, 9: { 7: 0.66, 2: 0.18 }, 1: { 2: 0.74 }, 4: { 7: 0.5, 2: 0.3 } } },
  { nome: 'Cabeça 3', mapa: { 6: { 5: 0.6, 4: 0.25 }, 2: { 9: 0.4, 5: 0.35 }, 7: { 5: 0.55, 2: 0.3 }, 9: { 2: 0.5, 8: 0.3 }, 1: { 4: 0.6 }, 4: { 1: 0.5, 9: 0.3 } } },
];

@Component({
  selector: 'lab-atencao',
  template: `
    <div class="controles">
      @for (c of cabecas; track c.nome) {
        <button class="p" [attr.aria-pressed]="h() === $index" (click)="h.set($index)">{{ c.nome }}</button>
      }
    </div>
    <div class="palco frase">
      @for (w of frase; track $index; let i = $index) {
        <button class="p w" [class.alvo]="sel() === i" [style.--f]="peso(i)" [disabled]="false" (click)="escolher(i)">
          {{ w }}@if (peso(i) > 0) { <small>{{ pc(peso(i)) }}</small> }
        </button>
      }
    </div>
    <div class="msg" role="status">
      <p>Ao processar <strong>"{{ frase[sel()] }}"</strong>, {{ forte() }}</p>
      <p class="mini suave">Pesos inventados para ilustrar. Toque em "ela", "multou", "atrasou", "auditor", "empresa" ou "imposto".</p>
    </div>
  `,
  styles: `
    .frase { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
    .w { flex-direction: column; gap: 0; min-width: 44px; background: color-mix(in srgb, var(--acc) calc(var(--f) * 75%), var(--sup)); }
    .w.alvo { border: 3px solid var(--g1); }
    .w small { font-size: 0.68rem; opacity: 0.85; }
  `,
})
export class LabAtencao {
  readonly frase = FRASE;
  readonly cabecas = CABECAS;
  readonly h = signal(0);
  readonly sel = signal(6);
  readonly forte = computed(() => {
    const m = CABECAS[this.h()].mapa[this.sel()];
    if (!m) return 'esta cabeça não destaca ninguém no exemplo.';
    const [i] = Object.entries(m).sort((a, b) => b[1] - a[1])[0];
    return `a ${CABECAS[this.h()].nome.toLowerCase()} presta mais atenção em "${FRASE[+i]}".`;
  });
  peso(i: number) {
    return CABECAS[this.h()].mapa[this.sel()]?.[i] ?? 0;
  }
  pc(v: number) {
    return pct(v);
  }
  escolher(i: number) {
    this.sel.set(i);
  }
}

/* ---------- cebola ---------- */
const CAMADAS = [
  { sigla: 'IA', nome: 'Inteligência artificial', d: 'Tudo que busca comportamento inteligente, inclusive regras escritas à mão (sistemas especialistas).' },
  { sigla: 'ML', nome: 'Machine learning', d: 'A parte da IA que aprende com dados: árvores, k-means, SVM, regressões…' },
  { sigla: 'RNA', nome: 'Redes neurais artificiais', d: 'A parte do ML feita de neurônios, pesos e camadas.' },
  { sigla: 'DL', nome: 'Deep learning', d: 'Redes com várias camadas ocultas: CNN, LSTM, Transformer. Extraem sozinhas as características.' },
];
const ITENS = [
  { t: 'Sistema especialista de regras fiscais', n: 0 },
  { t: 'Árvore de decisão treinada com dados', n: 1 },
  { t: 'Rede com uma única camada oculta', n: 2 },
  { t: 'Transformer de um LLM', n: 3 },
];

@Component({
  selector: 'lab-cebola',
  template: `
    <div class="palco">
      <svg viewBox="0 0 320 300" role="group" aria-label="Camadas: IA, machine learning, redes neurais, deep learning" style="max-width:420px;margin:0 auto">
        @for (c of camadas; track c.sigla; let i = $index) {
          <g class="c" tabindex="0" role="button" [attr.aria-label]="c.nome" (click)="sel.set(i)" (keydown.enter)="sel.set(i)">
            <circle cx="160" [attr.cy]="150 + i * 22" [attr.r]="146 - i * 34" [attr.fill]="sel() === i ? 'var(--acc)' : 'var(--sup)'" stroke="var(--acc)" stroke-width="2.5" />
            <text x="160" [attr.y]="i === 3 ? 222 : 26 + i * 56" text-anchor="middle" font-size="17" font-weight="800" [attr.fill]="sel() === i ? 'var(--prim-ink)' : 'var(--tinta)'">{{ c.sigla }}</text>
          </g>
        }
      </svg>
    </div>
    <div class="msg entra" role="status"><p><strong>{{ camadas[sel()].nome }}.</strong> {{ camadas[sel()].d }}</p></div>
    <p style="margin:12px 0 4px"><b>Qual é a camada MAIS INTERNA de cada exemplo?</b></p>
    @for (it of itens; track it.t; let i = $index) {
      <div class="item">
        <span>{{ it.t }}</span>
        <div class="linha">
          @for (c of camadas; track c.sigla; let n = $index) {
            <button class="p" [class.certo]="resp()[i] === n && it.n === n" [class.errado]="resp()[i] === n && it.n !== n" (click)="marcar(i, n)">{{ c.sigla }}{{ resp()[i] === n ? (it.n === n ? ' ✔' : ' ✖') : '' }}</button>
          }
        </div>
      </div>
    }
  `,
  styles: `
    .c { cursor: pointer; }
    .c:focus-visible circle { stroke: #f0a81c; stroke-width: 5; }
    .item { border-top: 1px solid var(--linha); padding: 8px 0; display: grid; gap: 5px; }
    .certo { background: var(--ok-bg); border-color: var(--ok-linha); }
    .errado { background: var(--ruim-bg); border-color: var(--ruim-linha); }
  `,
})
export class LabCebola {
  readonly camadas = CAMADAS;
  readonly itens = ITENS;
  readonly sel = signal(0);
  readonly resp = signal<Record<number, number>>({});
  marcar(i: number, n: number) {
    this.resp.update((r) => ({ ...r, [i]: n }));
  }
}
