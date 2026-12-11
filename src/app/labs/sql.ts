import { Component, computed, signal } from '@angular/core';
import { embaralhar } from '../core/util';

const GRUPOS = [
  { id: 'DCL', nome: 'controle de acesso' },
  { id: 'DTL', nome: 'transação' },
  { id: 'DDL', nome: 'estrutura' },
  { id: 'DML', nome: 'dados' },
  { id: 'DQL', nome: 'consulta' },
];

const COMANDOS: { c: string; g: string[]; d: string }[] = [
  { c: 'GRANT', g: ['DCL'], d: 'concede permissão' },
  { c: 'REVOKE', g: ['DCL'], d: 'retira permissão' },
  { c: 'DENY', g: ['DCL'], d: 'nega permissão (só em alguns SGBDs)' },
  { c: 'COMMIT', g: ['DTL'], d: 'confirma e encerra a transação' },
  { c: 'ROLLBACK', g: ['DTL'], d: 'desfaz a transação' },
  { c: 'SAVEPOINT', g: ['DTL'], d: 'marca um ponto de retorno' },
  { c: 'CREATE', g: ['DDL'], d: 'cria objetos (tabela, índice, banco)' },
  { c: 'ALTER', g: ['DDL'], d: 'muda a estrutura' },
  { c: 'TRUNCATE', g: ['DDL'], d: 'esvazia a tabela de uma vez' },
  { c: 'DROP', g: ['DDL'], d: 'remove o objeto inteiro' },
  { c: 'INSERT', g: ['DML'], d: 'cria linhas' },
  { c: 'UPDATE', g: ['DML'], d: 'altera valores' },
  { c: 'DELETE', g: ['DML'], d: 'remove linhas' },
  { c: 'SELECT', g: ['DQL', 'DML'], d: 'lê dados: na doutrina é DQL, e a banca já aceitou como DML' },
];

@Component({
  selector: 'lab-sql-grupos',
  template: `
    @if (atual(); as a) {
      <p class="suave mini">Comando {{ i() + 1 }} de {{ lista().length }} · acertos {{ acertos() }}</p>
      <div class="palco centro"><div class="numero">{{ a.c }}</div></div>
      <div class="controles linha meio">
        @for (g of grupos; track g.id) {
          <button [class.prim]="escolha() && a.g.includes(g.id)" [disabled]="!!escolha()" (click)="escolher(g.id)">
            <b>{{ g.id }}</b>&ngsp;<span class="mini">{{ g.nome }}</span>
          </button>
        }
      </div>
      @if (escolha(); as e) {
        <div class="msg entra" [class.ok]="a.g.includes(e)" [class.ruim]="!a.g.includes(e)" role="status">
          <p><strong>{{ a.g.includes(e) ? 'Isso!' : 'Não.' }}</strong> {{ a.c }} é {{ a.g.join(' (ou ') }}{{ a.g.length > 1 ? ')' : '' }}: {{ a.d }}.</p>
        </div>
        <div class="linha fim" style="margin-top:8px"><button class="prim" (click)="proximo()">Próximo comando →</button></div>
      }
    } @else {
      <div class="msg ok"><p><strong>Fim:</strong> {{ acertos() }} de {{ lista().length }} certos.</p></div>
      <div class="linha meio" style="margin-top:8px"><button (click)="recomecar()">↺ Jogar de novo</button></div>
    }
  `,
})
export class LabSqlGrupos {
  readonly grupos = GRUPOS;
  readonly lista = signal(embaralhar(COMANDOS));
  readonly i = signal(0);
  readonly acertos = signal(0);
  readonly escolha = signal<string | null>(null);
  readonly atual = computed(() => this.lista()[this.i()]);

  escolher(g: string) {
    this.escolha.set(g);
    if (this.atual().g.includes(g)) this.acertos.update((n) => n + 1);
  }
  proximo() {
    this.escolha.set(null);
    this.i.update((n) => n + 1);
  }
  recomecar() {
    this.lista.set(embaralhar(COMANDOS));
    this.i.set(0);
    this.acertos.set(0);
    this.escolha.set(null);
  }
}

interface Linha {
  id: number;
  nome: string;
  valor: number;
}
const BASE: Linha[] = [
  { id: 1, nome: 'Ana', valor: 100 },
  { id: 2, nome: 'Bruno', valor: 200 },
  { id: 3, nome: 'Carla', valor: 300 },
];

@Component({
  selector: 'lab-transacao',
  template: `
    <table>
      <caption style="text-align:left;font-weight:700"><code>guia</code> {{ aberta() ? '· transação aberta (ainda dá para voltar)' : '' }}</caption>
      <tr><th>id</th><th>contribuinte</th><th>valor</th></tr>
      @for (l of linhas(); track l.id) {
        <tr class="novo"><td>{{ l.id }}</td><td>{{ l.nome }}</td><td>{{ l.valor }}</td></tr>
      } @empty {
        <tr><td colspan="3" class="centro suave">tabela vazia</td></tr>
      }
    </table>
    <div class="controles">
      <button class="p" (click)="rodar('begin')" [disabled]="aberta()">BEGIN</button>
      <button class="p" (click)="rodar('delwhere')">DELETE WHERE id = 2</button>
      <button class="p" (click)="rodar('del')">DELETE sem WHERE</button>
      <button class="p" (click)="rodar('upd')">UPDATE sem WHERE</button>
      <button class="p" (click)="rodar('commit')" [disabled]="!aberta()">COMMIT</button>
      <button class="p" (click)="rodar('rollback')" [disabled]="!aberta()">ROLLBACK</button>
      <button class="p liso" (click)="rodar('reset')">↺ Recomeçar</button>
    </div>
    <div class="msg" role="status"><p>{{ msg() }}</p></div>
  `,
})
export class LabTransacao {
  readonly linhas = signal<Linha[]>(BASE);
  private readonly ponto = signal<Linha[] | null>(null);
  readonly aberta = computed(() => this.ponto() !== null);
  readonly msg = signal('Abra uma transação com BEGIN, apague tudo e tente voltar com ROLLBACK.');

  rodar(c: string) {
    const antes = this.linhas();
    const sem = this.aberta() ? '' : ' Sem BEGIN, o comando já ficou gravado (autocommit, o padrão em muitos SGBDs).';
    switch (c) {
      case 'begin':
        this.ponto.set(antes);
        this.msg.set('Transação iniciada. Daqui em diante, nada é definitivo até o COMMIT.');
        break;
      case 'delwhere':
        this.linhas.set(antes.filter((l) => l.id !== 2));
        this.msg.set('O WHERE escolheu a linha: só o id 2 foi apagado.' + sem);
        break;
      case 'del':
        this.linhas.set([]);
        this.msg.set('Sem WHERE, o DELETE atinge TODAS as linhas (uma a uma). O TRUNCATE esvaziaria de uma vez só.' + sem);
        break;
      case 'upd':
        this.linhas.set(antes.map((l) => ({ ...l, valor: 0 })));
        this.msg.set('Sem WHERE, o UPDATE zerou o valor de todo mundo.' + sem);
        break;
      case 'commit':
        this.ponto.set(null);
        this.msg.set('COMMIT: a transação foi ENCERRADA e as mudanças são definitivas.');
        break;
      case 'rollback':
        this.linhas.set(this.ponto() ?? BASE);
        this.ponto.set(null);
        this.msg.set('ROLLBACK: tudo voltou ao estado do BEGIN. É a atomicidade (ou faz tudo, ou não faz nada).');
        break;
      default:
        this.linhas.set(BASE);
        this.ponto.set(null);
        this.msg.set('Tabela restaurada.');
    }
  }
}
