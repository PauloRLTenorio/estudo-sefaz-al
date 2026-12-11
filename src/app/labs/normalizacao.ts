import { Component, computed, signal } from '@angular/core';

interface Tabela {
  nome: string;
  cab: string[];
  linhas: string[][];
  marca?: number[];
}

interface Fase {
  rotulo: string;
  titulo: string;
  texto: string;
  deps: string[];
  tabelas: Tabela[];
}

const FASES: Fase[] = [
  {
    rotulo: 'Bagunça',
    titulo: 'Tudo numa tabela só',
    texto: 'Cada linha é um auditor. A célula "infrações" guarda várias coisas de uma vez, então o valor não é atômico.',
    deps: ['id_auditor → nome, setor', 'setor → andar', 'id_infração → descrição'],
    tabelas: [
      {
        nome: 'auditoria',
        cab: ['id_auditor', 'nome', 'setor', 'andar', 'infrações'],
        linhas: [
          ['7', 'Ana', 'ICMS', '3º', '501 Sem nota; 502 Atraso'],
          ['8', 'Bruno', 'ITCD', '5º', '501 Sem nota'],
        ],
        marca: [4],
      },
    ],
  },
  {
    rotulo: '1FN',
    titulo: 'Primeira forma normal: valores atômicos',
    texto: 'Uma infração por linha. A chave agora é o par (id_auditor, id_infração). Mas nome, setor e andar dependem só do id_auditor, e a descrição só do id_infração: são dependências PARCIAIS.',
    deps: ['(id_auditor, id_infração) é a chave', 'id_auditor → nome, setor, andar  (parcial)', 'id_infração → descrição  (parcial)'],
    tabelas: [
      {
        nome: 'auditoria',
        cab: ['🔑 auditor', '🔑 infração', 'nome', 'setor', 'andar', 'descrição'],
        linhas: [
          ['7', '501', 'Ana', 'ICMS', '3º', 'Sem nota'],
          ['7', '502', 'Ana', 'ICMS', '3º', 'Atraso'],
          ['8', '501', 'Bruno', 'ITCD', '5º', 'Sem nota'],
        ],
        marca: [2, 3, 4, 5],
      },
    ],
  },
  {
    rotulo: '2FN',
    titulo: 'Segunda forma normal: sem dependência parcial',
    texto: 'Cada coisa que dependia de só um pedaço da chave ganhou sua tabela. Sobra um problema: em "auditor", o andar depende do setor, que depende do id. É uma dependência TRANSITIVA.',
    deps: ['id_auditor → setor', 'setor → andar', 'logo id_auditor → andar, indiretamente'],
    tabelas: [
      { nome: 'auditor', cab: ['🔑 auditor', 'nome', 'setor', 'andar'], linhas: [['7', 'Ana', 'ICMS', '3º'], ['8', 'Bruno', 'ITCD', '5º']], marca: [2, 3] },
      { nome: 'infracao', cab: ['🔑 infração', 'descrição'], linhas: [['501', 'Sem nota'], ['502', 'Atraso']] },
      { nome: 'auditoria', cab: ['🔑 auditor', '🔑 infração'], linhas: [['7', '501'], ['7', '502'], ['8', '501']] },
    ],
  },
  {
    rotulo: '3FN',
    titulo: 'Terceira forma normal: sem dependência transitiva',
    texto: 'O andar foi morar junto do setor. Agora todo atributo depende da chave, de toda a chave e de nada além da chave. Em compensação, para montar o relatório completo será preciso juntar 4 tabelas.',
    deps: ['id_auditor → nome, setor', 'setor → andar', 'id_infração → descrição'],
    tabelas: [
      { nome: 'auditor', cab: ['🔑 auditor', 'nome', '🔗 setor'], linhas: [['7', 'Ana', 'ICMS'], ['8', 'Bruno', 'ITCD']] },
      { nome: 'setor', cab: ['🔑 setor', 'andar'], linhas: [['ICMS', '3º'], ['ITCD', '5º']] },
      { nome: 'infracao', cab: ['🔑 infração', 'descrição'], linhas: [['501', 'Sem nota'], ['502', 'Atraso']] },
      { nome: 'auditoria', cab: ['🔑 auditor', '🔑 infração'], linhas: [['7', '501'], ['7', '502'], ['8', '501']] },
    ],
  },
];

@Component({
  selector: 'lab-normalizacao',
  template: `
    <div class="controles" role="tablist">
      @for (f of fases; track f.rotulo) {
        <button class="p" [attr.aria-pressed]="i() === $index" (click)="ir($index)">{{ f.rotulo }}</button>
      }
    </div>
    <div class="palco entra">
      <h4>{{ fase().titulo }}</h4>
      <p class="mini">{{ fase().texto }}</p>
      @for (t of fase().tabelas; track t.nome) {
        <div class="rola">
          <table>
            <caption style="text-align:left;font-weight:700"><code>{{ t.nome }}</code></caption>
            <tr>@for (c of t.cab; track c) { <th [class.sel]="t.marca?.includes($index)">{{ c }}</th> }</tr>
            @for (l of t.linhas; track $index) {
              <tr>@for (v of l; track $index) { <td [class.sel]="t.marca?.includes($index)">{{ v }}</td> }</tr>
            }
          </table>
        </div>
      }
      <p class="mini suave"><b>Dependências:</b> {{ fase().deps.join(' · ') }}</p>
    </div>

    <div class="controles">
      <button class="p" (click)="anomalia()">Teste: a Ana mudou de nome. Quantas linhas alterar?</button>
    </div>
    @if (ver()) {
      <div class="msg entra" [class.ok]="linhasAna() === 1" [class.ruim]="linhasAna() > 1" role="status">
        <p><strong>{{ linhasAna() }} {{ linhasAna() > 1 ? 'linhas.' : 'linha.' }}</strong>
        {{ linhasAna() > 1 ? 'Esquecer uma deixa o banco contraditório: é a anomalia de atualização.' : (i() === 0 ? 'Parece fácil, mas cadastrar uma infração sem auditor é impossível (anomalia de inserção) e apagar a linha do Bruno apaga o setor ITCD junto (anomalia de remoção).' : 'O nome está guardado num lugar só. Sem anomalia de atualização.') }}</p>
      </div>
    }
  `,
})
export class LabNormalizacao {
  readonly fases = FASES;
  readonly i = signal(0);
  readonly ver = signal(false);
  readonly fase = computed(() => FASES[this.i()]);
  readonly linhasAna = computed(() =>
    this.fase().tabelas.reduce((n, t) => n + t.linhas.filter((l) => l.includes('Ana')).length, 0),
  );

  ir(i: number) {
    this.i.set(i);
  }

  anomalia() {
    this.ver.set(true);
  }
}
