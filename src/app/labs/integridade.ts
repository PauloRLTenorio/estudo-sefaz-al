import { Component, signal } from '@angular/core';

interface Tentativa {
  rotulo: string;
  id: number | null;
  projeto: number | null;
  nome: string;
}

@Component({
  selector: 'lab-integridade',
  template: `
    <div class="duas">
      <div>
        <h4>Tabela <code>projeto</code></h4>
        <table>
          <tr><th>🔑 id</th><th>nome</th></tr>
          @for (p of projetos; track p.id) {
            <tr [class.sel]="destaque() === p.id"><td>{{ p.id }}</td><td>{{ p.nome }}</td></tr>
          }
        </table>
      </div>
      <div>
        <h4>Tabela <code>contrato</code></h4>
        <table>
          <tr><th>🔑 id</th><th>nome</th><th>🔗 projeto_id</th></tr>
          @for (c of contratos(); track $index) {
            <tr [class.novo]="$index >= 2"><td>{{ c.id }}</td><td>{{ c.nome }}</td><td>{{ c.projeto ?? 'NULL' }}</td></tr>
          }
        </table>
      </div>
    </div>

    <p style="margin:12px 0 4px"><b>Tente inserir um contrato:</b></p>
    <div class="controles">
      @for (t of tentativas; track t.rotulo) {
        <button class="p" (click)="inserir(t)">{{ t.rotulo }}</button>
      }
      <button class="p liso" (click)="limpar()">↺ Recomeçar</button>
    </div>
    @if (msg(); as m) {
      <div class="msg entra" [class.ok]="m.ok" [class.ruim]="!m.ok" role="status">
        <p><code>{{ m.sql }}</code></p>
        <p><strong>{{ m.ok ? '✔ Aceito.' : '✖ Rejeitado.' }}</strong> {{ m.texto }}</p>
      </div>
    }
  `,
})
export class LabIntegridade {
  readonly projetos = [
    { id: 1, nome: 'Rodovia' },
    { id: 2, nome: 'Ponte' },
  ];
  private readonly base = [
    { id: 10, nome: 'Obra A', projeto: 1 as number | null },
    { id: 11, nome: 'Obra B', projeto: 2 as number | null },
  ];
  readonly contratos = signal(this.base);
  readonly msg = signal<{ ok: boolean; texto: string; sql: string } | null>(null);
  readonly destaque = signal<number | null>(null);

  readonly tentativas: Tentativa[] = [
    { rotulo: 'Para o projeto 2', id: 12, projeto: 2, nome: 'Obra C' },
    { rotulo: 'De novo para o projeto 2', id: 13, projeto: 2, nome: 'Obra D' },
    { rotulo: 'Sem projeto (NULL)', id: 14, projeto: null, nome: 'Obra E' },
    { rotulo: 'Para o projeto 9', id: 15, projeto: 9, nome: 'Obra F' },
    { rotulo: 'Com id 10 repetido', id: 10, projeto: 1, nome: 'Obra G' },
    { rotulo: 'Com id NULL', id: null, projeto: 1, nome: 'Obra H' },
  ];

  inserir(t: Tentativa) {
    const sql = `INSERT INTO contrato VALUES (${t.id ?? 'NULL'}, '${t.nome}', ${t.projeto ?? 'NULL'});`;
    const falha = (texto: string) => this.msg.set({ ok: false, texto, sql });
    this.destaque.set(t.projeto);
    if (t.id === null) return falha('A chave primária não pode ser nula (integridade de entidade).');
    if (this.contratos().some((c) => c.id === t.id)) {
      return falha('A chave primária não pode se repetir: já existe esse id (integridade de entidade).');
    }
    if (t.projeto !== null && !this.projetos.some((p) => p.id === t.projeto)) {
      return falha('Não existe o projeto 9. A chave estrangeira só aceita valores que existem na coluna referenciada (integridade referencial). Seria um registro órfão.');
    }
    this.contratos.update((l) => [...l, { id: t.id as number, nome: t.nome, projeto: t.projeto }]);
    const texto = t.projeto === null
      ? 'A chave estrangeira PODE ser nula, a não ser que a coluna tenha a restrição NOT NULL.'
      : this.contratos().filter((c) => c.projeto === t.projeto).length > 1
        ? `O projeto ${t.projeto} aparece mais de uma vez: a chave estrangeira PODE se repetir.`
        : 'O projeto existe na tabela referenciada.';
    this.msg.set({ ok: true, texto, sql });
  }

  limpar() {
    this.contratos.set(this.base);
    this.msg.set(null);
    this.destaque.set(null);
  }
}
