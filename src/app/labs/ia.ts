import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { embaralhar } from '../core/util';

/* ---------- geração token a token ---------- */
type Cand = [string, number, boolean?];
const PASSOS: Cand[][] = [
  [['A', 78], ['Maceió', 14], ['Bem', 5]],
  [[' capital', 93], [' cidade', 5], [' sede', 2]],
  [[' de', 88], [' do', 7], [' alagoana', 4]],
  [[' Al', 97], [' Ser', 2], [' Per', 1]],
  [['agoas', 99], ['guma', 1], ['emanha', 0]],
  [[' é', 91], [' se', 5], [' fica', 3]],
  [[' Mace', 86], [' Ara', 9, true], [' Reci', 4, true]],
  [['ió', 98], ['dônia', 1, true], ['ira', 1]],
  [['.', 85], [',', 12], [' e', 2]],
  [['<fim>', 94], [' Ela', 4], [' Lá', 1]],
];

@Component({
  selector: 'lab-tokens',
  template: `
    <div class="msg"><p><b>Prompt:</b> Qual é a capital de Alagoas?</p></div>
    <div class="palco saida">
      @for (t of saida(); track $index) {
        <span class="tk entra" [class.alu]="t.alu">{{ t.txt }}</span>
      }
      @if (!fim()) { <span class="cursor" aria-hidden="true">▍</span> }
    </div>
    @if (!fim()) {
      <p class="mini" style="margin:10px 0 4px">Próximo token: o modelo calcula as probabilidades. <b>Toque em um</b> ou deixe ele escolher.</p>
      <div class="cands">
        @for (c of passo(); track c[0]) {
          <button class="p cand" (click)="pegar(c)">
            <code>{{ c[0] }}</code><span class="barra"><i [style.width.%]="c[1]"></i></span><b>{{ c[1] }}%</b>
          </button>
        }
      </div>
    }
    <div class="controles">
      <button class="p prim" (click)="pegar(passo()[0])" [disabled]="fim()">Gerar o mais provável →</button>
      <button class="p liso" (click)="saida.set([])">↺ Recomeçar</button>
    </div>
    @if (alucinou()) {
      <div class="msg ruim entra"><p><strong>Alucinação!</strong> A frase continua fluente e confiante, mas está falsa. O modelo escolhe pelo que é provável, não pelo que é verdade.</p></div>
    } @else if (fim()) {
      <div class="msg ok entra"><p><strong>Token de finalização.</strong> {{ saida().length }} tokens gerados, um de cada vez, cada um olhando todo o contexto anterior.</p></div>
    }
  `,
  styles: `
    .saida { min-height: 62px; font-size: 1.15rem; display: flex; flex-wrap: wrap; align-items: center; gap: 3px; }
    .tk { border-radius: 6px; padding: 1px 5px; background: var(--prim-fraco); white-space: pre; }
    .tk:nth-child(even) { background: var(--aviso-bg); }
    .tk.alu { background: var(--ruim-bg); outline: 2px solid var(--ruim-linha); }
    .cursor { color: var(--acc); }
    .cands { display: grid; gap: 6px; }
    .cand { display: grid; grid-template-columns: 90px 1fr 44px; justify-items: start; }
    .cand .barra { width: 100%; }
    .cand b { justify-self: end; }
  `,
})
export class LabTokens {
  readonly saida = signal<{ txt: string; alu: boolean }[]>([]);
  readonly fim = computed(() => this.saida().length >= PASSOS.length);
  readonly passo = computed(() => PASSOS[Math.min(this.saida().length, PASSOS.length - 1)]);
  readonly alucinou = computed(() => this.saida().some((t) => t.alu));
  pegar(c: Cand) {
    if (!this.fim()) this.saida.update((s) => [...s, { txt: c[0].trim() || c[0], alu: !!c[2] }]);
  }
}

/* ---------- API: três formas de receber a resposta ---------- */
const FLUXOS = {
  conexao: ['➡️ Sistema: "resuma este processo"', '⏳ Conexão fica aberta, esperando…', '⏳ …modelo processando…', '⬅️ API: resposta pronta, na mesma conexão'],
  polling: ['➡️ Sistema: "resuma este processo"', '⬅️ API: "recebi, protocolo 42"', '➡️ Sistema: "o 42 está pronto?"  ⬅️ "ainda não"', '➡️ Sistema: "o 42 está pronto?"  ⬅️ "ainda não"', '➡️ Sistema: "o 42 está pronto?"  ⬅️ "sim, aqui está"'],
  webhook: ['➡️ Sistema: "resuma este processo e me avise neste endereço"', '⬅️ API: "recebi"', '🧘 Sistema segue fazendo outras coisas', '🔔 API chama o endereço do sistema com a resposta'],
};

@Component({
  selector: 'lab-api',
  template: `
    <div class="controles">
      <button class="p" [attr.aria-pressed]="modo() === 'conexao'" (click)="rodar('conexao')">Conexão aberta</button>
      <button class="p" [attr.aria-pressed]="modo() === 'polling'" (click)="rodar('polling')">Polling</button>
      <button class="p" [attr.aria-pressed]="modo() === 'webhook'" (click)="rodar('webhook')">Webhook</button>
    </div>
    <div class="palco" style="min-height:190px">
      @for (l of linhas(); track $index) {
        <p class="entra" style="margin:0 0 7px">{{ l }}</p>
      } @empty {
        <p class="suave" style="margin:0">Escolha uma forma para ver a conversa entre o seu sistema e a API.</p>
      }
    </div>
  `,
})
export class LabApi {
  readonly modo = signal<keyof typeof FLUXOS | null>(null);
  readonly n = signal(0);
  readonly linhas = computed(() => (this.modo() ? FLUXOS[this.modo()!].slice(0, this.n()) : []));
  private tempo?: ReturnType<typeof setInterval>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.tempo));
  }
  rodar(m: keyof typeof FLUXOS) {
    clearInterval(this.tempo);
    this.modo.set(m);
    this.n.set(1);
    this.tempo = setInterval(() => {
      this.n.update((v) => v + 1);
      if (this.n() >= FLUXOS[m].length) clearInterval(this.tempo);
    }, 900);
  }
}

/* ---------- RAG ---------- */
const TRECHOS = [
  { id: 0, x: 55, y: 60, rotulo: 'IPVA · prazo', txt: 'Art. 4º O IPVA pode ser pago em até 6 parcelas, com vencimento no último dia útil do mês.' },
  { id: 1, x: 150, y: 66, rotulo: 'IPVA · desconto', txt: 'Art. 5º A cota única paga até o vencimento tem desconto de 5%.' },
  { id: 2, x: 232, y: 56, rotulo: 'ITCD · isenção', txt: 'Art. 9º É isenta do ITCD a transmissão de imóvel de pequeno valor a herdeiro que nele resida.' },
  { id: 3, x: 310, y: 70, rotulo: 'ITCD · prazo', txt: 'Art. 11. O ITCD deve ser recolhido em até 60 dias da abertura do inventário.' },
  { id: 4, x: 105, y: 188, rotulo: 'ICMS · multa', txt: 'Art. 20. O atraso no ICMS sujeita o contribuinte a multa de 0,33% ao dia, até 20%.' },
  { id: 5, x: 190, y: 190, rotulo: 'ICMS · prazo', txt: 'Art. 19. O ICMS apurado no mês é recolhido até o dia 10 do mês seguinte.' },
  { id: 6, x: 308, y: 200, rotulo: 'Férias · servidor', txt: 'Art. 31. O servidor pode dividir as férias em até três períodos.' },
];
const PERGUNTAS = [
  { p: 'Tem desconto para quitar o IPVA de uma vez?', x: 103, y: 106, sem: 'Em geral os estados dão 10% de desconto. (inventado)', com: 'Sim: 5% para a cota única paga até o vencimento (art. 5º).' },
  { p: 'Em quanto tempo pago o imposto de herança?', x: 276, y: 112, sem: 'O prazo é de 30 dias após o falecimento. (inventado)', com: 'Em até 60 dias da abertura do inventário (art. 11).' },
  { p: 'Quanto é a multa por pagar ICMS atrasado?', x: 134, y: 150, sem: 'A multa é fixa em 2%. (inventado)', com: '0,33% ao dia, limitada a 20% (art. 20).' },
];

@Component({
  selector: 'lab-rag',
  template: `
    <p style="margin-bottom:4px"><b>Faça uma pergunta</b>&ngsp;<span class="suave mini">(a lei do exemplo é fictícia)</span></p>
    <div class="controles">
      @for (q of perguntas; track q.p) {
        <button class="p" [attr.aria-pressed]="sel() === $index" (click)="perguntar($index)">{{ q.p }}</button>
      }
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 230" role="img" aria-label="Espaço dos vetores">
        <text x="8" y="16" font-size="11" fill="var(--suave)">espaço dos significados (2 das centenas de dimensões)</text>
        @if (passo() >= 3) {
          @for (t of achados(); track t.id) {
            <line [attr.x1]="q()!.x" [attr.y1]="q()!.y" [attr.x2]="t.x" [attr.y2]="t.y" stroke="var(--g1)" stroke-width="2.5" />
          }
        }
        @for (t of trechos; track t.id) {
          <circle [attr.cx]="t.x" [attr.cy]="t.y" [attr.r]="passo() >= 3 && eAchado(t.id) ? 11 : 7" [attr.fill]="passo() >= 3 && eAchado(t.id) ? 'var(--g1)' : 'var(--acc)'" />
          <text [attr.x]="t.x" [attr.y]="t.y + 23" text-anchor="middle" font-size="11" fill="var(--tinta)">{{ t.rotulo }}</text>
        }
        @if (q() && passo() >= 2) {
          <g class="entra">
            <path [attr.d]="'M' + q()!.x + ' ' + (q()!.y - 11) + 'l11 11-11 11-11-11z'" style="fill: var(--g4)" stroke="var(--tinta)" />
            <text [attr.x]="q()!.x" [attr.y]="q()!.y + 25" text-anchor="middle" font-size="11" font-weight="700" fill="var(--tinta)">sua pergunta</text>
          </g>
        }
      </svg>
    </div>

    @if (q()) {
      <ol class="passos">
        <li [class.on]="passo() >= 1">Pergunta recebida</li>
        <li [class.on]="passo() >= 2">Vira vetor (embedding)</li>
        <li [class.on]="passo() >= 3">Busca os mais próximos</li>
        <li [class.on]="passo() >= 4">Monta o prompt ampliado</li>
        <li [class.on]="passo() >= 5">LLM responde</li>
      </ol>
      <div class="controles">
        <button class="p prim" (click)="passo.set(passo() + 1)" [disabled]="passo() >= 5">Próximo passo →</button>
      </div>
      @if (passo() >= 4) {
        <div class="msg entra">
          <p><strong>Prompt ampliado</strong></p>
          <p class="mini">Pergunta: {{ q()!.p }}<br />Responda usando os trechos:</p>
          @for (t of achados(); track t.id) { <p class="mini">📎 {{ t.txt }}</p> }
        </div>
      }
      @if (passo() >= 5) {
        <div class="duas entra" style="margin-top:10px">
          <div class="msg ruim" style="margin:0"><p><strong>Sem RAG</strong></p><p class="mini">{{ q()!.sem }}</p></div>
          <div class="msg ok" style="margin:0"><p><strong>Com RAG</strong></p><p class="mini">{{ q()!.com }}</p></div>
        </div>
      }
    }
  `,
  styles: `
    .passos { list-style: decimal inside; padding: 0; margin: 10px 0 0; display: flex; flex-wrap: wrap; gap: 5px; font-size: 0.8rem; }
    .passos li { border: 1px solid var(--linha); border-radius: 99px; padding: 2px 10px; color: var(--suave); }
    .passos li.on { background: var(--prim-fraco); color: var(--tinta); border-color: var(--acc); font-weight: 650; }
  `,
})
export class LabRag {
  readonly trechos = TRECHOS;
  readonly perguntas = PERGUNTAS;
  readonly sel = signal<number | null>(null);
  readonly passo = signal(0);
  readonly q = computed(() => (this.sel() === null ? null : PERGUNTAS[this.sel()!]));
  readonly achados = computed(() => {
    const q = this.q();
    if (!q) return [];
    return [...TRECHOS].sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y)).slice(0, 2);
  });
  perguntar(i: number) {
    this.sel.set(i);
    this.passo.set(1);
  }
  eAchado(id: number) {
    return this.achados().some((t) => t.id === id);
  }
}

/* ---------- qual paradigma? ---------- */
const SITUACOES = [
  { t: 'Milhares de declarações já marcadas como "fraude" ou "regular" treinam um classificador.', r: 'Supervisionado' },
  { t: 'Contribuintes são separados em grupos parecidos, sem nenhuma categoria definida antes.', r: 'Não supervisionado' },
  { t: 'Um agente testa rotas de fiscalização e ganha pontos quando encontra irregularidade.', r: 'Reforço' },
  { t: '200 notas rotuladas à mão ajudam a pseudorrotular outras 2 milhões, e tudo vira treino.', r: 'Semissupervisionado' },
  { t: 'O modelo esconde palavras de um texto e aprende a adivinhá-las: o próprio dado dá a resposta.', r: 'Autossupervisionado' },
  { t: 'Um modelo que reconhece objetos é reaproveitado para ler placas de veículos.', r: 'Transfer learning' },
];

@Component({
  selector: 'lab-paradigmas',
  template: `
    @if (atual(); as c) {
      <p class="suave mini">Situação {{ i() + 1 }} de {{ casos().length }} · acertos {{ acertos() }}</p>
      <div class="palco"><p style="margin:0">{{ c.t }}</p></div>
      <div class="controles">
        @for (v of opcoes; track v) {
          <button class="p" [class.prim]="escolha() && v === c.r" [disabled]="!!escolha()" (click)="escolher(v)">{{ v }}</button>
        }
      </div>
      @if (escolha(); as e) {
        <div class="msg entra" [class.ok]="e === c.r" [class.ruim]="e !== c.r" role="status">
          <p><strong>{{ e === c.r ? 'Isso!' : 'Não.' }}</strong> É {{ c.r }}.</p>
        </div>
        <div class="linha fim" style="margin-top:8px"><button class="prim" (click)="proximo()">Próxima →</button></div>
      }
    } @else {
      <div class="msg ok"><p><strong>Fim:</strong> {{ acertos() }} de {{ casos().length }}.</p></div>
      <div class="linha meio" style="margin-top:8px"><button (click)="recomecar()">↺ Jogar de novo</button></div>
    }
  `,
})
export class LabParadigmas {
  readonly opcoes = ['Supervisionado', 'Não supervisionado', 'Reforço', 'Semissupervisionado', 'Autossupervisionado', 'Transfer learning'];
  readonly casos = signal(embaralhar(SITUACOES));
  readonly i = signal(0);
  readonly acertos = signal(0);
  readonly escolha = signal<string | null>(null);
  readonly atual = computed(() => this.casos()[this.i()]);
  escolher(v: string) {
    this.escolha.set(v);
    if (v === this.atual().r) this.acertos.update((n) => n + 1);
  }
  proximo() {
    this.escolha.set(null);
    this.i.update((n) => n + 1);
  }
  recomecar() {
    this.casos.set(embaralhar(SITUACOES));
    this.i.set(0);
    this.acertos.set(0);
    this.escolha.set(null);
  }
}
