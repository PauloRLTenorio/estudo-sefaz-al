import { Aula } from './types';

export const AULAS_DADOS: Aula[] = [
  {
    id: 'integridade', num: 1, area: 'dados', icone: '🔑', minutos: 10, destaque: 'Muito cobrado',
    titulo: 'Chaves e restrições de integridade', curto: 'Integridade',
    em30s: 'A tabela tem regras que a planilha não tem. Chave primária: única e não nula. Chave estrangeira: só valores que existem no destino; pode repetir e pode ser nula.',
    passos: [
      {
        tipo: 'texto', titulo: 'Tabela não é planilha',
        html: `<p>No <b>modelo relacional</b>, os dados ficam em <b>relações</b> (tabelas): cada linha é um registro (tupla) e cada coluna é um atributo.</p>
<p>Numa planilha você escreve o que quiser em qualquer célula: texto no meio dos números, por exemplo. Numa tabela, o banco <b>recusa</b> o que fere as regras. Essas regras são as <b>restrições de integridade</b>.</p>
<div class="caixa"><b>Atributo derivado</b><p>Lucro = receita − despesa. Em regra ele não é gravado: guardam-se receita e despesa e o lucro é calculado na leitura. Se for muito consultado e importante, pode-se gravar. Não é regra absoluta.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Domínio: o que cabe na coluna',
        html: `<p>A <b>integridade de domínio</b> define os valores aceitos em cada coluna (tipo, faixa, formato).</p>
<p>Exemplo: o CPF aparece formatado na tela, mas é gravado como texto de tamanho fixo: <code>CHAR(11)</code>.</p>
<div class="caixa cuidado"><b>⚠ Pegadinha já cobrada</b><p>O <b>tipo de dado</b> pertence ao <b>modelo físico</b>, não ao lógico. Cada SGBD tem os seus (o Oracle usa <code>VARCHAR2</code>), e o modelo lógico precisa servir a qualquer um.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Chave e entidade: a chave primária',
        html: `<div class="grade">
<div><b>Integridade de chave</b>O atributo-chave é <b>único</b>. Ela, sozinha, não fala de nulo.</div>
<div><b>Integridade de entidade</b>A chave primária é <b>única E não nula</b>.</div>
</div>
<div class="caixa cuidado"><b>⚠ Detalhe fino</b><p>Só a chave primária junta as duas coisas. Um atributo <code>UNIQUE</code> não pode repetir, mas a unicidade por si não proíbe o nulo.</p></div>
<div class="caixa reforco"><b>E o nulo?</b><p>Nulo é "valor desconhecido", não é zero nem vazio. A lógica do SQL tem três estados: verdadeiro, falso e <b>desconhecido</b>.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Imutabilidade e chave substituta',
        html: `<p>Costuma-se citar uma terceira característica da chave primária: a <b>imutabilidade</b>. Na teoria, não muda. Na prática, o banco até deixa mudar: o CNPJ de uma empresa, por exemplo, pode eventualmente ser alterado.</p>
<p>Por isso cria-se a <b>surrogate key</b> (chave <b>substituta</b> ou <b>artificial</b>): um atributo inventado só para identificar, como um <code>id</code> que nunca muda. Ele não é uma característica real da entidade.</p>
<div class="caixa analogia"><b>Na prova</b><p>"Chaves primárias são imutáveis": pelo conceito, marque <b>certo</b>. Quem trabalha com banco costuma errar por pensar no que dá para fazer na prática.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Referencial: a chave estrangeira',
        html: `<p>A <b>integridade referencial</b> liga um par de colunas: a <b>chave estrangeira</b> de uma tabela aponta para uma chave (normalmente a primária) de outra. O destino precisa ser um atributo-chave, isto é, único.</p>
<p>A chave estrangeira não guarda "um valor qualquer": ela aponta para algo que já existe. Por isso só pode ter:</p>
<ul><li>um valor que <b>existe</b> na coluna referenciada (se lá há 1, 3, 5 e 7, não cabe 9); ou</li><li><b>nulo</b>, a não ser que se declare <code>NOT NULL</code> (o que se faz na maioria dos casos).</li></ul>
<div class="caixa cuidado"><b>⚠ Guarde</b><p>A chave estrangeira <b>pode repetir</b> e <b>pode ser nula</b>. Registro apontando para algo que não existe é um <b>registro órfão</b>, e é isso que a regra evita.</p></div>`,
      },
      { tipo: 'lab', lab: 'integridade' },
      {
        tipo: 'teste', itens: [
          { texto: 'Uma chave estrangeira não pode ter valores repetidos.', certo: false, porque: 'Pode repetir: vários contratos podem apontar para o mesmo projeto.' },
          { texto: 'A chave primária deve ser única e não nula.', certo: true, porque: 'É a integridade de entidade.' },
          { texto: 'O tipo de dado de uma coluna é definido no modelo lógico.', certo: false, porque: 'Pertence ao modelo físico, porque muda de SGBD para SGBD.' },
        ],
      },
      { tipo: 'questao', id: 'q01', intro: 'Questão sobre uma empresa montando seu banco: projetos, contratos e medições. Pense no que liga uma coisa à outra.' },
      { tipo: 'questao', id: 'q02', intro: 'A definição clássica. Repare no que a frase diz que é o destino da chave estrangeira.' },
      { tipo: 'resumo', itens: ['Domínio: o que cabe na coluna.', 'Chave: único. Entidade (chave primária): único e não nulo.', 'Referencial: chave estrangeira só com valor existente ou nulo; pode repetir.', 'Surrogate key: identificador artificial que não muda.'] },
    ],
    pegadinhas: [
      'Tipo de dado é do modelo FÍSICO.',
      'Chave estrangeira PODE repetir e PODE ser nula.',
      'O destino da chave estrangeira precisa ser atributo-chave (único), não necessariamente a primária.',
      'Integridade de chave fala de unicidade; a de entidade acrescenta o "não nulo".',
    ],
    cartoes: [
      ['O que a integridade de domínio controla?', 'Quais valores (tipo, faixa, formato) cabem em cada coluna.'],
      ['Chave primária: quais as duas exigências?', 'Ser única e não nula (integridade de entidade).'],
      ['Que valores uma chave estrangeira aceita?', 'Os que existem na coluna referenciada, ou nulo (se não houver NOT NULL).'],
      ['O que é registro órfão?', 'Registro cuja chave estrangeira aponta para algo que não existe.'],
      ['O que é surrogate key?', 'Chave substituta (artificial): atributo criado só para identificar, que nunca muda.'],
    ],
  },
  {
    id: 'normalizacao', num: 2, area: 'dados', icone: '🧩', minutos: 12,
    titulo: 'Normalização, formas normais e desempenho', curto: 'Normalização',
    em30s: 'Normalizar é quebrar a informação em tabelas menores para evitar anomalias. 1FN: atômico. 2FN: sem dependência parcial. 3FN: sem transitiva. Bom para OLTP, ruim para análise.',
    passos: [
      {
        tipo: 'texto', titulo: 'Para que normalizar: as três anomalias',
        html: `<p><b>Normalizar</b> é quebrar a informação em partes menores, para facilitar a manutenção e evitar <b>anomalias</b>. Pense numa tabela única com tudo sobre alunos e orientadores:</p>
<div class="grade">
<div><b>Inserção</b>Não consigo cadastrar o aluno sem informar o orientador (ou tenho de gravar nulo).</div>
<div><b>Atualização</b>O mesmo dado está em 500 linhas e preciso mudar todas.</div>
<div><b>Remoção</b>Ao apagar uma parte, sou obrigado a perder o resto junto.</div>
</div>
<p>Quem propôs as três primeiras formas normais foi <b>Codd</b>; a "3,5" é de <b>Boyce e Codd</b>; a 4ª e a 5ª vieram depois e quase não caem.</p>
<div class="caixa cuidado"><b>⚠ A análise é sequencial</b><p>Perguntaram se está na 3FN? Confira primeiro a 1FN, depois a 2FN, depois a 3FN. Cada forma exige todas as anteriores.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Dependência funcional (a linguagem das formas normais)',
        html: `<p><code>A → B</code> lê-se "A determina B": para um mesmo valor de A, o valor de B é sempre o mesmo. Ex.: <code>CPF → nome</code>.</p>
<div class="grade">
<div><b>Trivial</b><code>AB → B</code>. O determinado já estava dentro do determinante.</div>
<div><b>Não trivial</b><code>A → B</code>. O determinado não está no determinante.</div>
<div><b>Transitiva</b><code>A → B → C</code>. Logo A determina C, mas indiretamente.</div>
</div>`,
      },
      {
        tipo: 'texto', titulo: 'As formas normais',
        html: `<div class="rola"><table>
<tr><th>Forma</th><th>O que exige</th></tr>
<tr><td><b>1FN</b></td><td>Só valores <b>atômicos</b>: nada de atributo composto, multivalorado ou tabela dentro de tabela.</td></tr>
<tr><td><b>2FN</b></td><td>Estar na 1FN e <b>não ter dependência parcial</b> (atributo que depende de só um pedaço da chave composta).</td></tr>
<tr><td><b>3FN</b></td><td>Estar na 2FN e <b>não ter dependência transitiva</b>. Também se diz: os atributos dependem unicamente da chave primária.</td></tr>
<tr><td><b>BCNF (3,5)</b></td><td>Em toda dependência funcional <b>não trivial</b>, o determinante é uma <b>superchave</b>. Cuida dos casos em que há outras chaves candidatas.</td></tr>
<tr><td><b>4FN</b></td><td>Elimina dependências <b>multivaloradas</b>.</td></tr>
<tr><td><b>5FN</b></td><td>Elimina dependências de <b>junção</b> (decompor sem perder informação).</td></tr>
</table></div>
<div class="caixa cuidado"><b>⚠ Já cobrado</b><p>Se a chave primária tem <b>uma só coluna</b> e a tabela está na 1FN, ela está <b>automaticamente na 2FN</b>: não existe "parte" da chave.</p></div>`,
      },
      { tipo: 'lab', lab: 'normalizacao' },
      {
        tipo: 'teste', itens: [
          { texto: 'Se uma tabela na 1FN tem chave primária de uma única coluna, ela está na 2FN.', certo: true, porque: 'Sem chave composta, não há dependência parcial.' },
          { texto: 'A terceira forma normal trata a dependência parcial.', certo: false, porque: 'Parcial é a 2FN. A 3FN trata a transitiva.' },
          { texto: 'Para estar na BCNF, o determinante de toda dependência não trivial deve ser superchave.', certo: true, porque: 'É a definição de Boyce-Codd.' },
        ],
      },
      { tipo: 'questao', id: 'q03', intro: 'Antes de responder, faça a conferência sequencial: o que a 2FN exige ALÉM de depender da chave?' },
      {
        tipo: 'texto', titulo: 'O preço de normalizar: junções e índices',
        html: `<p>Quanto mais normalizado, mais tabelas. Para ler tudo junto é preciso fazer <b>junções</b> (<code>JOIN</code>) pelas colunas em comum, e junção custa memória e tempo.</p>
<p>Sem <b>índice</b>, para cada linha de uma tabela o banco pode ter de percorrer a outra inteira. Cada tabela a mais multiplica o trabalho. Com índice, ele vai direto à linha certa: o índice é um grande <b>otimizador</b> de consultas e junções.</p>
<div class="caixa cuidado"><b>⚠ Índice não é de graça</b><p>Ocupa espaço e encarece a <b>inserção</b>, porque precisa ser recalculado. Não se cria índice à vontade.</p></div>
<p>Sistemas de administração tributária costumam ser muito normalizados: uma consulta pode juntar 10, 15 ou 20 tabelas.</p>`,
      },
      {
        tipo: 'texto', titulo: 'Transacional x analítico',
        html: `<div class="rola"><table>
<tr><th></th><th>Transacional (OLTP)</th><th>Analítico</th></tr>
<tr><td><b>Normalização</b></td><td>Alta</td><td>Baixa</td></tr>
<tr><td><b>Redundância (repetição)</b></td><td>Baixa</td><td>Alta</td></tr>
<tr><td><b>Foco</b></td><td>Registrar e atualizar sem erro</td><td>Ler muito, rápido</td></tr>
</table></div>
<div class="caixa analogia"><b>A gangorra</b><p>Normalização e redundância são opostos: subiu uma, desceu a outra. No analítico, repetir dado é útil porque evita junções.</p></div>`,
      },
      { tipo: 'questao', id: 'q04', intro: 'Truque da banca: frase longa, com a primeira metade certa. Divida em duas e julgue cada parte.' },
      { tipo: 'resumo', itens: ['Anomalias: inserção, atualização, remoção.', '1FN atômico · 2FN sem parcial · 3FN sem transitiva · BCNF determinante superchave.', 'Análise sempre em sequência.', 'Normalizado = bom para OLTP; analítico quer redundância.'] },
    ],
    pegadinhas: [
      '2FN não é só "depender da chave": é depender da chave INTEIRA e já estar na 1FN.',
      'Chave de uma coluna + 1FN = já está na 2FN.',
      '3FN é boa para transacional, NÃO para analítico.',
      'BCNF fala de dependência NÃO TRIVIAL.',
      'Iterativo/"dependência indireta" = transitiva.',
    ],
    cartoes: [
      ['Quais as três anomalias que a normalização evita?', 'Inserção, atualização e remoção.'],
      ['1FN exige o quê?', 'Apenas valores atômicos (sem compostos, multivalorados ou tabelas aninhadas).'],
      ['O que é dependência parcial?', 'Atributo que depende de só uma parte da chave composta (proibida na 2FN).'],
      ['O que é dependência transitiva?', 'A → B e B → C, logo C depende de A indiretamente (proibida na 3FN).'],
      ['Quando a BCNF é atendida?', 'Quando todo determinante de dependência não trivial é superchave.'],
      ['Por que normalização atrapalha o ambiente analítico?', 'Exige muitas junções, que são custosas. Análise quer redundância.'],
    ],
  },
  {
    id: 'sql', num: 3, area: 'dados', icone: '⌨️', minutos: 10,
    titulo: 'SQL: as sublinguagens e as transações', curto: 'SQL',
    em30s: 'DCL controla acesso, DTL/TCL controla transação, DDL mexe na estrutura, DML nos dados, DQL consulta. SELECT é DQL, mas a banca já aceitou como DML.',
    passos: [
      {
        tipo: 'texto', titulo: 'Cinco gavetas de comandos',
        html: `<p><b>SQL</b> é a linguagem dos bancos relacionais. Os comandos se dividem em cinco sublinguagens:</p>
<div class="rola"><table>
<tr><th>Sigla</th><th>Para quê</th><th>Comandos</th></tr>
<tr><td><b>DCL</b> (controle)</td><td>Acesso</td><td><code>GRANT</code> concede · <code>REVOKE</code> revoga · <code>DENY</code> nega</td></tr>
<tr><td><b>DTL / TCL</b> (transação)</td><td>Transações</td><td><code>BEGIN</code>, <code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT</code></td></tr>
<tr><td><b>DDL</b> (definição)</td><td>Estrutura</td><td><code>CREATE</code>, <code>ALTER</code>, <code>TRUNCATE</code>, <code>DROP</code></td></tr>
<tr><td><b>DML</b> (manipulação)</td><td>Dados</td><td><code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code></td></tr>
<tr><td><b>DQL</b> (consulta)</td><td>Leitura</td><td><code>SELECT</code></td></tr>
</table></div>
<p><code>REVOKE</code> desfaz tanto um <code>GRANT</code> quanto um <code>DENY</code>. O <code>DENY</code> não existe em todos os SGBDs: há um padrão (SQL <b>ANSI</b>), mas cada banco tem variações.</p>`,
      },
      {
        tipo: 'texto', titulo: 'Transações e o ACID',
        html: `<p>Uma <b>transação</b> é um pacote de operações. Ela deve respeitar o <b>ACID</b>:</p>
<div class="grade">
<div><b>Atomicidade</b>Ou todas as operações dão certo, ou nenhuma vale.</div>
<div><b>Consistência</b>O banco sai de um estado válido para outro válido.</div>
<div><b>Isolamento</b>Uma transação não atrapalha a outra.</div>
<div><b>Durabilidade</b>Confirmou, ficou gravado.</div>
</div>
<ul><li><code>BEGIN</code> começa a transação.</li><li><code>COMMIT</code> a <b>encerra</b> confirmando.</li><li><code>ROLLBACK</code> volta atrás.</li><li><code>SAVEPOINT</code> marca um ponto para onde se pode voltar.</li></ul>`,
      },
      {
        tipo: 'texto', titulo: 'DDL x DML (e o WHERE)',
        html: `<p><b>DDL</b> cria e muda <b>estruturas</b> (os metadados, "dados sobre os dados"): tabelas, bancos, índices e restrições, como a de chave estrangeira. <code>CREATE</code> cria <b>objetos</b>, não dados.</p>
<p><b>DML</b> mexe nos <b>dados</b>. Junto com a leitura, forma o <b>CRUD</b>: criar (<code>INSERT</code>), ler (<code>SELECT</code>), atualizar (<code>UPDATE</code>), remover (<code>DELETE</code>).</p>
<div class="grade">
<div><b>DELETE x TRUNCATE</b><code>DELETE</code> remove linha por linha e aceita <code>WHERE</code>. <code>TRUNCATE</code> (DDL) remove tudo de uma vez.</div>
<div><b>UPDATE x ALTER</b><code>UPDATE</code> muda <b>valores</b>. <code>ALTER</code> muda a <b>estrutura</b>, como adaptar a coluna do CNPJ para aceitar letras.</div>
</div>
<div class="caixa cuidado"><b>⚠ Sem WHERE, vale para tudo</b><p><code>DELETE</code> e <code>UPDATE</code> sem <code>WHERE</code> atingem todas as linhas.</p></div>`,
      },
      { tipo: 'lab', lab: 'transacao' },
      {
        tipo: 'texto', titulo: 'A polêmica do SELECT',
        html: `<p>Historicamente a banca colocava o <code>SELECT</code> na DML. Depois seguiu a doutrina mais recente, que o separa na <b>DQL</b>, porque ele <b>não altera dado nenhum</b>. Ele pode, sim, aparecer dentro de outros comandos como <b>subconsulta</b> (um <code>UPDATE</code> ou <code>DELETE</code> usando um <code>SELECT</code>).</p>
<p>Em 2024 e 2025 houve item dando como <b>errado</b> dizer que <code>SELECT</code> é DML. Mais recentemente, a banca voltou a aceitar.</p>
<div class="caixa analogia"><b>Como levar para a prova</b><p>Trate a DQL como um <b>subconjunto da DML</b>: "SELECT é DML" → certo; "SELECT é DQL" → certo.</p></div>`,
      },
      { tipo: 'lab', lab: 'sql-grupos' },
      { tipo: 'questao', id: 'q05', intro: 'É exatamente a polêmica acima, cobrada recentemente.' },
      {
        tipo: 'teste', itens: [
          { texto: 'TRUNCATE é um comando DML que remove linha por linha.', certo: false, porque: 'É DDL e remove tudo de uma vez. Quem vai linha a linha é o DELETE.' },
          { texto: 'COMMIT encerra uma transação, tornando as alterações definitivas.', certo: true, porque: 'Quem começa é o BEGIN; quem desfaz é o ROLLBACK.' },
          { texto: 'Para mudar o tipo de uma coluna usa-se UPDATE.', certo: false, porque: 'Mudar estrutura é ALTER.' },
        ],
      },
      { tipo: 'resumo', itens: ['DCL acesso · DTL transação · DDL estrutura · DML dados · DQL consulta.', 'ACID: atomicidade, consistência, isolamento, durabilidade.', 'UPDATE muda valor; ALTER muda estrutura.', 'SELECT: DQL, e a banca já aceitou DML.'] },
    ],
    pegadinhas: [
      'TRUNCATE é DDL; DELETE é DML.',
      'CREATE cria objetos, não dados (dados é INSERT).',
      'COMMIT encerra a transação; BEGIN começa.',
      'SELECT: aceite "é DML" e "é DQL".',
    ],
    cartoes: [
      ['Quais comandos são DCL?', 'GRANT, REVOKE e DENY (controle de acesso).'],
      ['Quais comandos são DDL?', 'CREATE, ALTER, TRUNCATE e DROP (estrutura).'],
      ['O que significa ACID?', 'Atomicidade, Consistência, Isolamento e Durabilidade.'],
      ['DELETE x TRUNCATE?', 'DELETE remove linha a linha (aceita WHERE); TRUNCATE remove tudo de uma vez (DDL).'],
      ['Onde entra o SELECT?', 'Na DQL (consulta); a banca já o aceitou como DML.'],
    ],
  },
];
