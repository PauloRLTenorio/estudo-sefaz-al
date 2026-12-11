import { Injectable, computed, effect, signal } from '@angular/core';

export type Marca = 'C' | 'E' | 'B';

export interface Resposta {
  r: Marca;
  ok: boolean;
  tentativas: number;
  erros: number;
}

export interface Cartao {
  caixa: number;
  proxima: number;
}

export interface Simulado {
  quando: number;
  certas: number;
  erradas: number;
  brancas: number;
  total: number;
  segundos: number;
}

export interface Estado {
  passo: Record<string, number>;
  vistos: Record<string, number>;
  feitas: Record<string, boolean>;
  ultima: string | null;
  respostas: Record<string, Resposta>;
  cartoes: Record<string, Cartao>;
  simulados: Simulado[];
  prefs: { tema: 'auto' | 'claro' | 'escuro'; fonte: number; tudoJunto: boolean };
}

const CHAVE = 'sefazal-ti-v1';
const VAZIO: Estado = {
  passo: {}, vistos: {}, feitas: {}, ultima: null, respostas: {}, cartoes: {}, simulados: [],
  prefs: { tema: 'auto', fonte: 1, tudoJunto: false },
};
/** dias até rever, por caixa (Leitner) */
export const INTERVALOS = [0, 1, 3, 7, 15];

function carregar(): Estado {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) {
      const v = JSON.parse(bruto) as Partial<Estado>;
      return { ...structuredClone(VAZIO), ...v, prefs: { ...VAZIO.prefs, ...(v.prefs ?? {}) } };
    }
  } catch {
    // armazenamento indisponível ou corrompido: começa do zero
  }
  return structuredClone(VAZIO);
}

@Injectable({ providedIn: 'root' })
export class Store {
  readonly estado = signal<Estado>(carregar());
  readonly prefs = computed(() => this.estado().prefs);

  constructor() {
    effect(() => {
      const s = this.estado();
      try {
        localStorage.setItem(CHAVE, JSON.stringify(s));
      } catch {
        // sem espaço ou modo privado: segue sem salvar
      }
    });
    effect(() => {
      const { tema, fonte } = this.prefs();
      const raiz = document.documentElement;
      raiz.dataset['tema'] = tema;
      raiz.style.fontSize = `${[93.75, 106.25, 118.75, 131.25][fonte] ?? 106.25}%`;
    });
  }

  private muda(f: (s: Estado) => Partial<Estado>) {
    this.estado.update((s) => ({ ...s, ...f(s) }));
  }

  verPasso(aula: string, passo: number) {
    this.muda((s) => ({
      ultima: aula,
      passo: { ...s.passo, [aula]: passo },
      vistos: { ...s.vistos, [aula]: Math.max(s.vistos[aula] ?? 0, passo + 1) },
    }));
  }

  concluir(aula: string, feita = true) {
    this.muda((s) => ({ feitas: { ...s.feitas, [aula]: feita } }));
  }

  responder(id: string, r: Marca, ok: boolean) {
    this.muda((s) => {
      const a = s.respostas[id];
      return {
        respostas: {
          ...s.respostas,
          [id]: { r, ok, tentativas: (a?.tentativas ?? 0) + 1, erros: (a?.erros ?? 0) + (ok || r === 'B' ? 0 : 1) },
        },
      };
    });
  }

  avaliarCartao(id: string, nota: 'errei' | 'quase' | 'sabia') {
    this.muda((s) => {
      const atual = s.cartoes[id]?.caixa ?? 0;
      const caixa = nota === 'errei' ? 0 : nota === 'quase' ? Math.max(1, atual) : Math.min(INTERVALOS.length - 1, atual + 1);
      const dia = new Date();
      dia.setHours(0, 0, 0, 0);
      dia.setDate(dia.getDate() + INTERVALOS[caixa]);
      return { cartoes: { ...s.cartoes, [id]: { caixa, proxima: dia.getTime() } } };
    });
  }

  guardarSimulado(x: Simulado) {
    this.muda((s) => ({ simulados: [x, ...s.simulados].slice(0, 20) }));
  }

  pref(p: Partial<Estado['prefs']>) {
    this.muda((s) => ({ prefs: { ...s.prefs, ...p } }));
  }

  zerar() {
    this.estado.set({ ...structuredClone(VAZIO), prefs: this.prefs() });
  }
}
