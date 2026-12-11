import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { num, sorteador } from '../core/util';
import { capturar, noSvg } from './arrasto';

interface P {
  x: number;
  y: number;
}

const CORES = ['var(--g1)', 'var(--g2)', 'var(--g3)', 'var(--g4)', 'var(--g5)'];
const LETRAS = ['A', 'B', 'C', 'D', 'E'];

function nuvens(semente: number): P[] {
  const r = sorteador(semente);
  const centros = [
    { x: 85, y: 75 },
    { x: 275, y: 70 },
    { x: 180, y: 215 },
  ];
  return centros.flatMap((c) =>
    Array.from({ length: 12 }, () => {
      const ang = r() * Math.PI * 2;
      const raio = Math.sqrt(r()) * 46;
      return { x: c.x + Math.cos(ang) * raio, y: c.y + Math.sin(ang) * raio };
    }),
  );
}

function espalhados(semente: number): P[] {
  const r = sorteador(semente);
  return Array.from({ length: 48 }, () => ({ x: 24 + r() * 312, y: 24 + r() * 232 }));
}

const d2 = (a: P, b: P) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

type Fase = 'intuicao' | 'inicio' | 'atribuiu' | 'moveu' | 'fim';

@Component({
  selector: 'lab-kmeans',
  template: `
    <ol class="trilha" aria-label="Etapas">
      @for (e of etapas; track e; let n = $index) {
        <li [class.on]="etapa() === n" [class.feito]="etapa() > n"><span>{{ n + 1 }}</span>{{ e }}</li>
      }
    </ol>

    <div class="controles">
      <span class="mini"><b>K =</b></span>
      @for (n of [2, 3, 4, 5]; track n) {
        <button class="p" [attr.aria-pressed]="k() === n" (click)="mudarK(n)">{{ n }}</button>
      }
      <button class="p" [attr.aria-pressed]="solto()" (click)="trocarDados()">Pontos espalhados</button>
      <button class="p" [attr.aria-pressed]="linhas()" (click)="linhas.set(!linhas())">Ver distâncias</button>
    </div>

    <div class="palco">
      <svg viewBox="0 0 360 280" role="img" aria-label="Pontos e centroides do k-means" (pointerdown)="novoPonto($event)">
        @if (linhas()) {
          @for (p of pontos(); track $index) {
            @if (grupo()[$index] !== undefined) {
              <line [attr.x1]="p.x" [attr.y1]="p.y" [attr.x2]="centros()[grupo()[$index]].x" [attr.y2]="centros()[grupo()[$index]].y" [attr.stroke]="cores[grupo()[$index]]" stroke-width="1" opacity="0.45" />
            }
          }
        }
        @for (p of pontos(); track $index) {
          <circle [attr.cx]="p.x" [attr.cy]="p.y" r="5.5" [style.fill]="grupo()[$index] === undefined ? 'var(--cinza)' : cores[grupo()[$index]]" />
        }
        @for (c of centros(); track $index; let n = $index) {
          <g class="centro" (pointerdown)="pegar($event, n)" (pointermove)="arrastar($event, n)" (pointerup)="soltar()" (pointercancel)="soltar()" (touchstart)="$event.preventDefault()">
            <circle [attr.cx]="c.x" [attr.cy]="c.y" r="22" fill="transparent" />
            <circle [attr.cx]="c.x" [attr.cy]="c.y" r="11" fill="var(--sup)" [style.stroke]="cores[n]" stroke-width="3.5" />
            <path [attr.d]="'M' + (c.x - 5) + ' ' + c.y + 'h10M' + c.x + ' ' + (c.y - 5) + 'v10'" [style.stroke]="cores[n]" stroke-width="2.5" />
            <text [attr.x]="c.x + 15" [attr.y]="c.y - 9" font-size="14" font-weight="800" [style.fill]="cores[n]">{{ letras[n] }}</text>
          </g>
        }
      </svg>
    </div>

    <div class="placar">
      <div><small>Rodada</small><div class="numero">{{ rodada() }}</div></div>
      <div><small>Erro total (WCSS)</small><div class="numero">{{ wcss() }}</div></div>
      <div><small>Pontos que mudaram de grupo</small><div class="numero">{{ mudaram() ?? '—' }}</div></div>
    </div>

    <div class="msg" [class.ok]="fase() === 'fim'" role="status"><p><strong>{{ etapas[etapa()] }}.</strong> {{ texto() }}</p></div>

    <div class="controles linha meio">
      <button class="prim" (click)="passo()" [disabled]="fase() === 'fim'">Próximo passo →</button>
      <button (click)="tocar()" [disabled]="fase() === 'fim'">{{ tocando() ? '⏸ Pausar' : '▶ Rodar sozinho' }}</button>
      <button (click)="trocarCentros()">🎲 Trocar centros iniciais</button>
      <button class="liso" (click)="reiniciar()">↺ Recomeçar</button>
    </div>
    <p class="mini suave centro-txt">Arraste um centro (○+) ou toque no fundo para criar um ponto.</p>
  `,
  styles: `
    .trilha { list-style: none; padding: 0; margin: 0 0 6px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
    .trilha li { text-align: center; font-size: 0.74rem; color: var(--suave); line-height: 1.3; }
    .trilha span { display: grid; place-items: center; width: 28px; height: 28px; margin: 0 auto 3px; border-radius: 50%; background: var(--linha); font-weight: 800; color: var(--tinta); }
    .trilha .on { color: var(--acc); font-weight: 700; }
    .trilha .on span { background: var(--acc); color: var(--prim-ink); }
    .trilha .feito span { background: var(--prim-fraco); }
    svg { cursor: crosshair; }
    .centro { cursor: grab; }
    circle { transition: cx 0.5s, cy 0.5s; }
    .centro-txt { text-align: center; margin: 4px 0 0; }
  `,
})
export class LabKmeans {
  readonly cores = CORES;
  readonly letras = LETRAS;
  readonly etapas = ['Intuição', 'Inicialização', 'Atribuição', 'Convergência'];

  readonly k = signal(3);
  readonly solto = signal(false);
  readonly linhas = signal(false);
  readonly pontos = signal<P[]>(nuvens(11));
  readonly centros = signal<P[]>([]);
  readonly grupo = signal<number[]>([]);
  readonly fase = signal<Fase>('intuicao');
  readonly rodada = signal(0);
  readonly mudaram = signal<number | null>(null);
  readonly tocando = signal(false);

  private semente = 1;
  private tempo?: ReturnType<typeof setInterval>;
  private pegando: number | null = null;

  readonly etapa = computed(() => ({ intuicao: 0, inicio: 1, atribuiu: 2, moveu: 2, fim: 3 })[this.fase()]);

  readonly wcss = computed(() => {
    const g = this.grupo();
    const c = this.centros();
    if (!g.length) return '—';
    return num(this.pontos().reduce((s, p, i) => s + (g[i] === undefined ? 0 : d2(p, c[g[i]])), 0) / 100, 0);
  });

  readonly texto = computed(() => {
    switch (this.fase()) {
      case 'intuicao':
        return `São ${this.pontos().length} pontos sem rótulo. O objetivo é formar ${this.k()} grupos de pontos próximos. Toque em "Próximo passo".`;
      case 'inicio':
        return `${this.k()} pontos foram escolhidos como centros iniciais. Ainda ninguém tem grupo.`;
      case 'atribuiu':
        return 'Cada ponto mediu a distância até cada centroide e entrou no grupo do MAIS PRÓXIMO. Agora os centros vão para o meio dos grupos.';
      case 'moveu':
        return 'Cada centroide foi para a média do seu grupo. Com os centros em outro lugar, alguns pontos podem mudar de grupo.';
      default:
        return `Convergiu em ${this.rodada()} rodada(s): nenhum ponto mudou de grupo. Troque os centros iniciais e compare o erro total.`;
    }
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.parar());
  }

  private parar() {
    clearInterval(this.tempo);
    this.tocando.set(false);
  }

  private sortearCentros(): P[] {
    const r = sorteador(this.semente * 97 + this.k());
    const pts = this.pontos();
    const usados = new Set<number>();
    while (usados.size < this.k()) usados.add(Math.floor(r() * pts.length));
    return [...usados].map((i) => ({ ...pts[i] }));
  }

  reiniciar() {
    this.parar();
    this.fase.set('intuicao');
    this.centros.set([]);
    this.grupo.set([]);
    this.rodada.set(0);
    this.mudaram.set(null);
  }

  private iniciar() {
    this.centros.set(this.sortearCentros());
    this.grupo.set([]);
    this.rodada.set(0);
    this.mudaram.set(null);
    this.fase.set('inicio');
  }

  mudarK(n: number) {
    this.k.set(n);
    this.reiniciar();
  }

  trocarDados() {
    this.solto.update((v) => !v);
    this.pontos.set(this.solto() ? espalhados(5) : nuvens(11));
    this.reiniciar();
  }

  trocarCentros() {
    this.parar();
    this.semente++;
    this.iniciar();
  }

  private atribuir(): number {
    const c = this.centros();
    const antes = this.grupo();
    const novo = this.pontos().map((p) => c.reduce((m, q, i) => (d2(p, q) < d2(p, c[m]) ? i : m), 0));
    this.grupo.set(novo);
    return novo.filter((g, i) => g !== antes[i]).length;
  }

  passo() {
    const f = this.fase();
    if (f === 'intuicao') return this.iniciar();
    if (f === 'inicio' || f === 'moveu') {
      const n = this.atribuir();
      this.mudaram.set(n);
      this.rodada.update((r) => r + 1);
      if (n === 0) {
        this.fase.set('fim');
        this.parar();
      } else {
        this.fase.set('atribuiu');
      }
      return;
    }
    if (f === 'atribuiu') {
      const g = this.grupo();
      const pts = this.pontos();
      this.centros.update((c) =>
        c.map((q, i) => {
          const meus = pts.filter((_, j) => g[j] === i);
          if (!meus.length) return q;
          return { x: meus.reduce((s, p) => s + p.x, 0) / meus.length, y: meus.reduce((s, p) => s + p.y, 0) / meus.length };
        }),
      );
      this.fase.set('moveu');
    }
  }

  tocar() {
    if (this.tocando()) return this.parar();
    this.tocando.set(true);
    this.passo();
    this.tempo = setInterval(() => this.passo(), 1100);
  }

  pegar(ev: PointerEvent, n: number) {
    ev.stopPropagation();
    capturar(ev);
    this.parar();
    this.pegando = n;
  }

  arrastar(ev: PointerEvent, n: number) {
    if (this.pegando !== n) return;
    const p = noSvg(ev);
    const novo = { x: Math.max(12, Math.min(348, p.x)), y: Math.max(12, Math.min(268, p.y)) };
    this.centros.update((c) => c.map((q, i) => (i === n ? novo : q)));
    if (this.grupo().length) this.mudaram.set(this.atribuir());
    this.fase.set(this.grupo().length ? 'atribuiu' : 'inicio');
  }

  soltar() {
    this.pegando = null;
  }

  novoPonto(ev: PointerEvent) {
    // só com o mouse: no celular o toque precisa continuar servindo para rolar a página
    if (ev.pointerType !== 'mouse' || this.pegando !== null) return;
    this.parar();
    this.pontos.update((l) => [...l, noSvg(ev)]);
    if (this.grupo().length) {
      this.mudaram.set(this.atribuir());
      this.fase.set('atribuiu');
    }
  }
}

/* ---------- hierárquico: dendrograma ---------- */
const LINHA = [
  { n: 'A', v: 4 },
  { n: 'B', v: 8 },
  { n: 'C', v: 20 },
  { n: 'D', v: 23 },
  { n: 'E', v: 50 },
  { n: 'F', v: 62 },
  { n: 'G', v: 90 },
];

interface No {
  x: number;
  y: number;
  folhas: number[];
}

@Component({
  selector: 'lab-dendrograma',
  template: `
    <label class="faixa">Altura do corte <output>{{ corte() }}</output>
      <input type="range" min="1" max="32" [value]="corte()" (input)="corte.set(+$any($event.target).value)" />
    </label>
    <div class="palco">
      <svg viewBox="0 0 360 230" role="img" aria-label="Dendrograma">
        @for (u of unioes; track $index) {
          <path [attr.d]="u.d" fill="none" [attr.stroke]="u.h <= corte() ? 'var(--acc)' : 'var(--cinza)'" [attr.stroke-width]="u.h <= corte() ? 3.5 : 1.5" />
        }
        <line x1="6" x2="354" [attr.y1]="yDe(corte())" [attr.y2]="yDe(corte())" stroke="var(--ruim)" stroke-width="2" stroke-dasharray="7 5" />
        @for (l of folhas; track l.n; let i = $index) {
          <circle [attr.cx]="xDe(i)" cy="196" r="13" [style.fill]="cores[grupos()[i] % 5]" />
          <text [attr.x]="xDe(i)" y="201" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">{{ l.n }}</text>
          <text [attr.x]="xDe(i)" y="224" text-anchor="middle" font-size="11" fill="var(--suave)">{{ l.v }}</text>
        }
      </svg>
    </div>
    <div class="msg" role="status">
      <p><strong>{{ quantos() }} grupo(s).</strong> Cada junção mostra quando dois grupos se uniram (quanto mais alta, mais distantes). De baixo para cima é o <b>aglomerativo</b>; de cima para baixo, o <b>divisivo</b>.</p>
    </div>
  `,
})
export class LabDendrograma {
  readonly folhas = LINHA;
  readonly cores = CORES;
  readonly corte = signal(10);
  readonly unioes: { d: string; h: number; folhas: number[] }[] = [];

  readonly grupos = computed(() => {
    const pai = LINHA.map((_, i) => i);
    const raiz = (i: number): number => (pai[i] === i ? i : (pai[i] = raiz(pai[i])));
    for (const u of this.unioes) {
      if (u.h <= this.corte()) u.folhas.forEach((f) => (pai[raiz(f)] = raiz(u.folhas[0])));
    }
    const ordem: number[] = [];
    return LINHA.map((_, i) => {
      const r = raiz(i);
      if (!ordem.includes(r)) ordem.push(r);
      return ordem.indexOf(r);
    });
  });
  readonly quantos = computed(() => new Set(this.grupos()).size);

  constructor() {
    // ligação simples: junta sempre os dois grupos vizinhos mais próximos
    let nos: No[] = LINHA.map((_, i) => ({ x: this.xDe(i), y: 183, folhas: [i] }));
    while (nos.length > 1) {
      let m = 0;
      let h = Infinity;
      for (let i = 0; i < nos.length - 1; i++) {
        const d = LINHA[nos[i + 1].folhas[0]].v - LINHA[nos[i].folhas.at(-1)!].v;
        if (d < h) [m, h] = [i, d];
      }
      const a = nos[m];
      const b = nos[m + 1];
      const y = this.yDe(h);
      const folhas = [...a.folhas, ...b.folhas];
      this.unioes.push({ d: `M${a.x} ${a.y}V${y}H${b.x}V${b.y}`, h, folhas });
      nos = [...nos.slice(0, m), { x: (a.x + b.x) / 2, y, folhas }, ...nos.slice(m + 2)];
    }
  }

  xDe(i: number) {
    return 30 + i * 50;
  }
  yDe(h: number) {
    return 176 - (h / 32) * 164;
  }
}
