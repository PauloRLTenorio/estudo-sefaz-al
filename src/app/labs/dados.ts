import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { embaralhar } from '../core/util';

/* ---------- ETL x ELT ---------- */
@Component({
  selector: 'lab-pipeline',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="modo() === 'ETL'" (click)="trocar('ETL')">ETL</button>
      <button [attr.aria-pressed]="modo() === 'ELT'" (click)="trocar('ELT')">ELT</button>
      <button class="prim" (click)="rodar()">▶ Rodar a carga</button>
    </div>
    <ol class="trilho">
      @for (e of etapas(); track e.nome) {
        <li [class.on]="passo() === $index" [class.feito]="passo() > $index">
          <span class="ico" aria-hidden="true">{{ e.icone }}</span>
          <b>{{ e.nome }}</b>
          <small>{{ e.onde }}</small>
          <code>{{ e.dado }}</code>
        </li>
      }
    </ol>
    <div class="msg" role="status"><p>{{ fala() }}</p></div>
  `,
  styles: `
    .trilho { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); }
    li { background: var(--sup2); border: 2px solid var(--linha); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 2px; transition: 0.25s; }
    li.on { border-color: var(--acc); transform: translateY(-3px); background: var(--prim-fraco); }
    li.feito { border-color: var(--ok-linha); }
    .ico { font-size: 1.5rem; }
    small { color: var(--suave); }
    code { margin-top: 4px; font-size: 0.78rem; overflow-wrap: anywhere; }
  `,
})
export class LabPipeline {
  readonly modo = signal<'ETL' | 'ELT'>('ETL');
  readonly passo = signal(-1);
  private tempo?: ReturnType<typeof setInterval>;

  readonly etapas = computed(() => {
    const bruto = 'CPF 123.456.789-00 · "maceio "';
    const limpo = 'CPF ***.456.***-** · "Maceió"';
    return this.modo() === 'ETL'
      ? [
          { icone: '📥', nome: 'Extrair', onde: 'das fontes', dado: bruto },
          { icone: '🧼', nome: 'Transformar', onde: 'em área intermediária', dado: limpo },
          { icone: '🏛️', nome: 'Carregar', onde: 'no data warehouse', dado: limpo },
        ]
      : [
          { icone: '📥', nome: 'Extrair', onde: 'das fontes', dado: bruto },
          { icone: '🌊', nome: 'Carregar', onde: 'cru, no destino (data lake)', dado: bruto },
          { icone: '🧼', nome: 'Transformar', onde: 'dentro do destino', dado: limpo },
        ];
  });

  readonly fala = computed(() => {
    const p = this.passo();
    if (p < 0) return 'Escolha ETL ou ELT e rode a carga. Repare ONDE o CPF é mascarado.';
    if (p < 3) return `Etapa ${p + 1}: ${this.etapas()[p].nome.toLowerCase()} ${this.etapas()[p].onde}.`;
    return this.modo() === 'ETL'
      ? 'ETL: o dado já chega tratado (ninguém no destino vê o CPF), mas exige uma área intermediária, que custa caro. Combina com cargas em lote e data warehouse.'
      : 'ELT: o dado entra cru e é transformado no destino. Escala melhor, tem menor latência e facilita a carga em fluxo, mas o dado bruto fica guardado lá.';
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.tempo));
  }

  trocar(m: 'ETL' | 'ELT') {
    clearInterval(this.tempo);
    this.modo.set(m);
    this.passo.set(-1);
  }

  rodar() {
    clearInterval(this.tempo);
    this.passo.set(0);
    this.tempo = setInterval(() => {
      this.passo.update((p) => p + 1);
      if (this.passo() >= 3) clearInterval(this.tempo);
    }, 1100);
  }
}

/* ---------- repositórios ---------- */
const ITENS = [
  { nome: '📊 Tabela de arrecadação', tipo: 'estruturado' },
  { nome: '🧾 XML de nota fiscal', tipo: 'semiestruturado' },
  { nome: '🎥 Vídeo de fiscalização', tipo: 'não estruturado' },
  { nome: '🗂️ JSON de uma API', tipo: 'semiestruturado' },
  { nome: '📄 PDF de um processo', tipo: 'não estruturado' },
];

@Component({
  selector: 'lab-repositorios',
  template: `
    <p style="margin-bottom:4px"><b>Escolha um dado:</b></p>
    <div class="controles">
      @for (it of itens; track it.nome) {
        <button class="p" [attr.aria-pressed]="sel() === $index" (click)="sel.set($index)">{{ it.nome }}</button>
      }
    </div>
    @if (item(); as it) {
      <p class="mini">Esse dado é <b>{{ it.tipo }}</b>.</p>
      <div class="duas">
        @for (r of repos(); track r.nome) {
          <div class="msg entra" [class.ok]="r.aceita" [class.ruim]="!r.aceita">
            <p><strong>{{ r.aceita ? '✔' : '✖' }} {{ r.nome }}</strong></p>
            <p class="mini">{{ r.porque }}</p>
          </div>
        }
      </div>
    }
  `,
})
export class LabRepositorios {
  readonly itens = ITENS;
  readonly sel = signal<number | null>(null);
  readonly item = computed(() => (this.sel() === null ? null : ITENS[this.sel()!]));
  readonly repos = computed(() => {
    const e = this.item()?.tipo === 'estruturado';
    return [
      { nome: 'Data warehouse', aceita: e, porque: e ? 'Entra depois de validado contra o esquema (schema-on-write).' : 'Só aceita dado estruturado: teria de ser convertido antes.' },
      { nome: 'Data lake', aceita: true, porque: e ? 'Aceita, sem exigir esquema na escrita.' : 'Guarda cru; o esquema é aplicado só na leitura (schema-on-read).' },
      { nome: 'Lakehouse', aceita: true, porque: 'Guarda como o lake e põe uma camada que permite consultar com SQL e governar, como no warehouse.' },
    ];
  });
}

/* ---------- os Vs do Big Data ---------- */
const CASOS = [
  { t: 'Chegam milhares de notas fiscais por segundo e precisam ser processadas na hora.', v: 'Velocidade' },
  { t: 'A base já passa de centenas de terabytes.', v: 'Volume' },
  { t: 'Há planilhas, XML, imagens e áudios vindos de muitas fontes.', v: 'Variedade' },
  { t: 'Metade dos endereços está errada ou desatualizada: dá para confiar?', v: 'Veracidade' },
  { t: 'Os dados indicaram onde fiscalizar e a arrecadação subiu.', v: 'Valor' },
  { t: 'É um sofrimento fazer o sistema antigo conversar com o novo: o dado não flui.', v: 'Viscosidade' },
];

@Component({
  selector: 'lab-vs',
  template: `
    @if (atual(); as c) {
      <p class="suave mini">Situação {{ i() + 1 }} de {{ casos().length }} · acertos {{ acertos() }}</p>
      <div class="palco"><p style="margin:0">{{ c.t }}</p></div>
      <div class="controles">
        @for (v of vs; track v) {
          <button class="p" [class.prim]="escolha() && v === c.v" [disabled]="!!escolha()" (click)="escolher(v)">{{ v }}</button>
        }
      </div>
      @if (escolha(); as e) {
        <div class="msg entra" [class.ok]="e === c.v" [class.ruim]="e !== c.v" role="status">
          <p><strong>{{ e === c.v ? 'Isso!' : 'Não.' }}</strong> É {{ c.v }}.</p>
        </div>
        <div class="linha fim" style="margin-top:8px"><button class="prim" (click)="proximo()">Próxima →</button></div>
      }
    } @else {
      <div class="msg ok"><p><strong>Fim:</strong> {{ acertos() }} de {{ casos().length }}.</p></div>
      <div class="linha meio" style="margin-top:8px"><button (click)="recomecar()">↺ Jogar de novo</button></div>
    }
  `,
})
export class LabVs {
  readonly vs = ['Volume', 'Velocidade', 'Variedade', 'Veracidade', 'Valor', 'Viscosidade'];
  readonly casos = signal(embaralhar(CASOS));
  readonly i = signal(0);
  readonly acertos = signal(0);
  readonly escolha = signal<string | null>(null);
  readonly atual = computed(() => this.casos()[this.i()]);

  escolher(v: string) {
    this.escolha.set(v);
    if (v === this.atual().v) this.acertos.update((n) => n + 1);
  }
  proximo() {
    this.escolha.set(null);
    this.i.update((n) => n + 1);
  }
  recomecar() {
    this.casos.set(embaralhar(CASOS));
    this.i.set(0);
    this.acertos.set(0);
    this.escolha.set(null);
  }
}
